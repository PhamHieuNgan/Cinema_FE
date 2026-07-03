export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#131313",    // Đen Charcoal nền chính theo Stitch
        sidebar: "#0E0E0E",       // Container lowest cho Sidebar
        surface: "#1C1B1B",       // Card/Surface chính theo Stitch (sẽ override kính mờ)
        "on-surface": "#E5E2E1",  // Xám trắng sáng on-surface
        secondary: "#A0A0A0",     // Muted gray cho chữ phụ
        "surface-container-low": "#1C1B1B",
        "surface-container-lowest": "#0E0E0E",
        "surface-container": "#201F1F",
        "surface-container-high": "#2A2A2A",
        "surface-container-highest": "#353534",
        primary: {
          DEFAULT: "#E50914",     // Đỏ Cinema Red
          hover: "#C0000C",       // Đỏ hover
        },
        "primary-container": "#E50914",
        "on-primary-container": "#FFF7F6",
        accent: "#E9C349",        // VIP Gold
        header: "#0E0E0E",        // Header đen tuyền
        "border-theme": "rgba(255, 255, 255, 0.08)", // Viền mờ theo Stitch
        border: "rgba(255, 255, 255, 0.08)",
        success: "#22C55E",
        warning: "#F97316",
        danger: "#E50914",
        info: "#3B82F6",
      },
      borderRadius: {
        "card": "18px",
      },
      boxShadow: {
        "card": "0 10px 30px -5px rgba(17, 24, 39, 0.05), 0 4px 12px -2px rgba(17, 24, 39, 0.03)",
      }
    },
  },
  plugins: [],
};