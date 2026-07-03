import Joi from "joi";

export const createPaymentLinkSchema = Joi.object({
  suatChieuId: Joi.string().required().messages({
    "any.required": "Suất chiếu là bắt buộc",
  }),
  gheIds: Joi.array().items(Joi.string()).min(1).required().messages({
    "any.required": "Ghế là bắt buộc",
    "array.min": "Phải chọn ít nhất 1 ghế",
  }),
});
