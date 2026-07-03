import { Request, Response } from "express";
import { PayOS } from "@payos/node";
import prisma from "../../config/prisma";
import { tinhGiaVe } from "../../utils/pricing";

// Initialize PayOS SDK
const payos = new PayOS({
  clientId: process.env.PAYOS_CLIENT_ID || "",
  apiKey: process.env.PAYOS_API_KEY || "",
  checksumKey: process.env.PAYOS_CHECKSUM_KEY || "",
});

export const createPaymentLink = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { suatChieuId, gheIds } = req.body;

    const suatChieu = await prisma.suatChieu.findUnique({
      where: { id: suatChieuId },
      include: { phim: true },
    });
    if (!suatChieu) {
      res.status(404).json({ message: "Không tìm thấy suất chiếu" });
      return;
    }

    const ghes = await prisma.ghe.findMany({
      where: { id: { in: gheIds }, phongId: suatChieu.phongId },
      include: { loaiGhe: true },
    });
    if (ghes.length !== gheIds.length) {
      res.status(400).json({ message: "Một số ghế không thuộc phòng chiếu này" });
      return;
    }

    const booked = await prisma.ve.findMany({
      where: {
        suatChieuId,
        gheId: { in: gheIds },
        trangThai: "DA_DAT",
      },
    });
    if (booked.length > 0) {
      res.status(400).json({ message: "Một số ghế đã được đặt" });
      return;
    }

    const holds = await prisma.giuGhe.findMany({
      where: {
        suatChieuId,
        userId,
        gheId: { in: gheIds },
        trangThai: "DANG_GIU",
        thoiGianHetHan: { gte: new Date() },
      },
      orderBy: { thoiGianHetHan: "asc" },
    });

    if (holds.length === 0 || holds.length !== gheIds.length) {
      res.status(400).json({
        message:
          "Phiên giữ ghế đã hết hạn. Vui lòng quay lại chọn ghế và giữ ghế trước khi thanh toán.",
      });
      return;
    }

    const firstHold = holds[0];
    if (!firstHold) {
      res.status(400).json({ message: "Không tìm thấy phiên giữ ghế" });
      return;
    }

    // Calculate prices
    const danhSachNgayLe = await prisma.ngayLe.findMany();
    const ngayChieu = suatChieu.thoiGianBatDau;
    const gioBatDau = ngayChieu.getHours();
    const giaCoBan = suatChieu.giaSuatChieu || suatChieu.phim.giaCoBan;

    let tongTien = 0;
    for (const ghe of ghes) {
      const giaVe = tinhGiaVe(
        giaCoBan,
        ghe.loaiGhe.tenLoai,
        gioBatDau,
        ngayChieu,
        danhSachNgayLe.map((nl) => nl.ngay),
        suatChieu.apDungPhuPhiCuoiTuan,
        suatChieu.apDungPhuPhiNgayLe,
        suatChieu.apDungPhuPhiTheoGio
      );
      tongTien += Math.round(giaVe);
    }

    // Generate unique orderCode
    // PayOS orderCode must be a number, max 9007199254740991 (16 digits)
    // We use a 14-digit number: timestamp (seconds) * 10000 + random(0-9999)
    const orderCode = Math.floor(Date.now() / 1000) * 10000 + Math.floor(Math.random() * 10000);

    const frontendUrl = req.headers.origin || process.env.FRONTEND_URL || "http://localhost:5173";
    const expiredAt = Math.floor(new Date(firstHold.thoiGianHetHan).getTime() / 1000);

    // Limit description to 25 alphanumeric characters for PayOS
    const description = `Dat ve ${orderCode}`;

    const isMockMode = !process.env.PAYOS_CLIENT_ID || 
                        process.env.PAYOS_CLIENT_ID === "your_client_id" || 
                        process.env.PAYOS_CLIENT_ID.trim() === "";

    let paymentLink;
    if (isMockMode) {
      paymentLink = {
        orderCode,
        paymentLinkId: `MOCK-${orderCode}`,
        checkoutUrl: `${frontendUrl}/history`,
        qrCode: `00020101021238580010A00000072701240006970422011005831960250208QRPAY123530370454062000.005802VN5910MOCKPAYOS6005HANOI62220518Dat-ve-${orderCode}6304A3C2`,
        status: "PENDING",
      };
    } else {
      const paymentData = {
        orderCode,
        amount: tongTien,
        description,
        cancelUrl: `${frontendUrl}/payment?suatChieuId=${suatChieuId}&gheIds=${gheIds.join(",")}&total=${tongTien}&holdUntil=${new Date(firstHold.thoiGianHetHan).getTime()}`,
        returnUrl: `${frontendUrl}/history`,
        expiredAt,
      };

      paymentLink = await payos.paymentRequests.create(paymentData);
    }

    // Save transaction to DB with CHUA_THANH_TOAN status
    const thanhToan = await prisma.thanhToan.create({
      data: {
        userId,
        tongTien,
        phuongThuc: "PAYOS",
        trangThai: "CHUA_THANH_TOAN",
        payosOrderCode: orderCode,
        paymentLinkId: paymentLink.paymentLinkId,
        checkoutUrl: paymentLink.checkoutUrl,
        qrCode: paymentLink.qrCode,
        suatChieuId,
        gheIds: gheIds.join(","),
      },
    });

    res.status(201).json({
      message: "Tạo link thanh toán thành công",
      data: {
        thanhToan: {
          ...thanhToan,
          payosOrderCode: Number(thanhToan.payosOrderCode), // avoid float/bigint precision string representation issues
        },
        paymentLink,
      },
    });
  } catch (error: any) {
    console.error("Create Payment Link Error:", error);
    let message = "Lỗi tạo link thanh toán";
    if (error && (error.name === "InvalidSignatureError" || (error.message && error.message.toLowerCase().includes("signature")))) {
      message = "Lỗi chữ ký PayOS. Vui lòng kiểm tra lại thông tin cấu hình PAYOS_CLIENT_ID, PAYOS_API_KEY, PAYOS_CHECKSUM_KEY trong file .env trên Backend!";
    } else if (error && error.message) {
      message = `Lỗi PayOS: ${error.message}`;
    }
    res.status(500).json({ message });
  }
};

const processSuccessfulPayment = async (thanhToan: any): Promise<void> => {
  const userId = thanhToan.userId;
  const suatChieuId = thanhToan.suatChieuId;
  const gheIds = thanhToan.gheIds ? thanhToan.gheIds.split(",") : [];

  if (!suatChieuId || gheIds.length === 0) {
    throw new Error("Thông tin thanh toán không hợp lệ");
  }

  const suatChieu = await prisma.suatChieu.findUnique({
    where: { id: suatChieuId },
    include: { phim: true },
  });

  if (!suatChieu) {
    throw new Error("Không tìm thấy suất chiếu");
  }

  const ghes = await prisma.ghe.findMany({
    where: { id: { in: gheIds } },
    include: { loaiGhe: true },
  });

  const danhSachNgayLe = await prisma.ngayLe.findMany();
  const ngayChieu = suatChieu.thoiGianBatDau;
  const gioBatDau = ngayChieu.getHours();
  const giaCoBan = suatChieu.giaSuatChieu || suatChieu.phim.giaCoBan;

  // Execute in transaction to ensure tickets are created and seat holds are updated atomically
  await prisma.$transaction(async (tx) => {
    // Double-check: Make sure the seats are not already booked
    const booked = await tx.ve.findMany({
      where: {
        suatChieuId,
        gheId: { in: gheIds },
        trangThai: "DA_DAT",
      },
    });
    if (booked.length > 0) {
      throw new Error("Một số ghế trong giao dịch đã được đặt bởi người khác");
    }

    // Calculate precise pricing per seat
    const chiTietGia: any[] = [];
    for (const ghe of ghes) {
      const giaVe = tinhGiaVe(
        giaCoBan,
        ghe.loaiGhe.tenLoai,
        gioBatDau,
        ngayChieu,
        danhSachNgayLe.map((nl) => nl.ngay),
        suatChieu.apDungPhuPhiCuoiTuan,
        suatChieu.apDungPhuPhiNgayLe,
        suatChieu.apDungPhuPhiTheoGio
      );
      chiTietGia.push({
        gheId: ghe.id,
        giaVe: Math.round(giaVe),
      });
    }

    // Create Ve (Tickets)
    await Promise.all(
      ghes.map((ghe, idx) =>
        tx.ve.create({
          data: {
            userId,
            suatChieuId,
            gheId: ghe.id,
            thanhToanId: thanhToan.id,
            giaTien: chiTietGia[idx].giaVe,
            trangThai: "DA_DAT",
          },
        })
      )
    );

    // Update GiuGhe status to DA_MUA
    await tx.giuGhe.updateMany({
      where: {
        suatChieuId,
        userId,
        gheId: { in: gheIds },
        trangThai: "DANG_GIU",
      },
      data: { trangThai: "DA_MUA" },
    });

    // Update ThanhToan status to THANH_CONG
    await tx.thanhToan.update({
      where: { id: thanhToan.id },
      data: { trangThai: "THANH_CONG" },
    });
  });
};

export const handleWebhook = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const webhookBody = req.body;

    // Verify signatures
    const verifiedData = await payos.webhooks.verify(webhookBody);

    if (verifiedData) {
      const orderCode = verifiedData.orderCode;

      const thanhToan = await prisma.thanhToan.findUnique({
        where: { payosOrderCode: orderCode },
      });

      if (!thanhToan) {
        res.status(404).json({ message: "Không tìm thấy giao dịch" });
        return;
      }

      if (thanhToan.trangThai === "THANH_CONG") {
        res.status(200).json({ message: "Giao dịch đã được xử lý thành công trước đó" });
        return;
      }

      if (webhookBody.code === "00") {
        await processSuccessfulPayment(thanhToan);
      }

      res.status(200).json({ message: "Webhook processed successfully" });
      return;
    }

    res.status(400).json({ message: "Signature verification failed" });
  } catch (error) {
    console.error("PayOS Webhook Error:", error);
    res.status(500).json({ message: "Lỗi xử lý webhook" });
  }
};

export const getPaymentStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { orderCode } = req.params;
    const orderCodeNum = Number(orderCode);

    if (isNaN(orderCodeNum)) {
      res.status(400).json({ message: "Mã đơn hàng không hợp lệ" });
      return;
    }

    let thanhToan = await prisma.thanhToan.findUnique({
      where: { payosOrderCode: orderCodeNum },
    });

    if (!thanhToan) {
      res.status(404).json({ message: "Không tìm thấy giao dịch" });
      return;
    }

    // Direct status query to PayOS API (bypasses webhook requirement on localhost)
    const isMockMode = !process.env.PAYOS_CLIENT_ID || 
                        process.env.PAYOS_CLIENT_ID === "your_client_id" || 
                        process.env.PAYOS_CLIENT_ID.trim() === "";

    if (thanhToan.trangThai === "CHUA_THANH_TOAN" && !isMockMode) {
      try {
        const paymentLinkInfo = await payos.paymentRequests.get(orderCodeNum);
        if (paymentLinkInfo.status === "PAID") {
          await processSuccessfulPayment(thanhToan);
          thanhToan = await prisma.thanhToan.findUnique({
            where: { payosOrderCode: orderCodeNum },
          }) || thanhToan;
        } else if (paymentLinkInfo.status === "CANCELLED" || paymentLinkInfo.status === "EXPIRED") {
          thanhToan = await prisma.thanhToan.update({
            where: { id: thanhToan.id },
            data: { trangThai: "HUY" },
          });
        }
      } catch (payosError) {
        console.error("Failed to fetch payment info from PayOS:", payosError);
      }
    }

    res.status(200).json({
      data: {
        id: thanhToan.id,
        trangThai: thanhToan.trangThai,
        tongTien: thanhToan.tongTien,
        phuongThuc: thanhToan.phuongThuc,
        payosOrderCode: Number(thanhToan.payosOrderCode),
      },
    });
  } catch (error) {
    console.error("Get Payment Status Error:", error);
    res.status(500).json({ message: "Lỗi kiểm tra trạng thái thanh toán" });
  }
};

export const simulateMockSuccess = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { orderCode } = req.params;
    const orderCodeNum = Number(orderCode);

    if (isNaN(orderCodeNum)) {
      res.status(400).json({ message: "Mã đơn hàng không hợp lệ" });
      return;
    }

    const thanhToan = await prisma.thanhToan.findUnique({
      where: { payosOrderCode: orderCodeNum },
    });

    if (!thanhToan) {
      res.status(404).json({ message: "Không tìm thấy giao dịch" });
      return;
    }

    if (thanhToan.trangThai === "THANH_CONG") {
      res.status(200).json({ message: "Giao dịch đã được xử lý" });
      return;
    }

    const userId = thanhToan.userId;
    const suatChieuId = thanhToan.suatChieuId;
    const gheIds = thanhToan.gheIds ? thanhToan.gheIds.split(",") : [];

    if (!suatChieuId || gheIds.length === 0) {
      res.status(400).json({ message: "Thông tin thanh toán không hợp lệ" });
      return;
    }

    const suatChieu = await prisma.suatChieu.findUnique({
      where: { id: suatChieuId },
      include: { phim: true },
    });

    if (!suatChieu) {
      res.status(400).json({ message: "Không tìm thấy suất chiếu" });
      return;
    }

    const ghes = await prisma.ghe.findMany({
      where: { id: { in: gheIds } },
      include: { loaiGhe: true },
    });

    const danhSachNgayLe = await prisma.ngayLe.findMany();
    const ngayChieu = suatChieu.thoiGianBatDau;
    const gioBatDau = ngayChieu.getHours();
    const giaCoBan = suatChieu.giaSuatChieu || suatChieu.phim.giaCoBan;

    await prisma.$transaction(async (tx) => {
      const booked = await tx.ve.findMany({
        where: {
          suatChieuId,
          gheId: { in: gheIds },
          trangThai: "DA_DAT",
        },
      });
      if (booked.length > 0) {
        throw new Error("Một số ghế đã được đặt");
      }

      const chiTietGia: any[] = [];
      for (const ghe of ghes) {
        const giaVe = tinhGiaVe(
          giaCoBan,
          ghe.loaiGhe.tenLoai,
          gioBatDau,
          ngayChieu,
          danhSachNgayLe.map((nl) => nl.ngay),
          suatChieu.apDungPhuPhiCuoiTuan,
          suatChieu.apDungPhuPhiNgayLe,
          suatChieu.apDungPhuPhiTheoGio
        );
        chiTietGia.push({
          gheId: ghe.id,
          giaVe: Math.round(giaVe),
        });
      }

      await Promise.all(
        ghes.map((ghe, idx) =>
          tx.ve.create({
            data: {
              userId,
              suatChieuId,
              gheId: ghe.id,
              thanhToanId: thanhToan.id,
              giaTien: chiTietGia[idx].giaVe,
              trangThai: "DA_DAT",
            },
          })
        )
      );

      await tx.giuGhe.updateMany({
        where: {
          suatChieuId,
          userId,
          gheId: { in: gheIds },
          trangThai: "DANG_GIU",
        },
        data: { trangThai: "DA_MUA" },
      });

      await tx.thanhToan.update({
        where: { id: thanhToan.id },
        data: { trangThai: "THANH_CONG" },
      });
    });

    res.status(200).json({ message: "Giả lập thanh toán thành công" });
  } catch (error) {
    console.error("Simulate Mock Success Error:", error);
    res.status(500).json({ message: "Lỗi giả lập thanh toán" });
  }
};
