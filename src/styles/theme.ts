export const colors = {
  primary: "#917BD2",
  primaryDark: "#5B3CA1",
  primaryLight: "#B9AFE4",

  secondary: "#374151",
  secondaryLight: "#6B7280",
  secondaryDark: "#111827",
  // secondaryLight: "#ba68c8",

  success: "#10B981",
  greenLight: "#D1FAE5",
  warning: "#E4B600",
  error: "#EF4444",
  info: "#3B82F6",

  yellowDark: "#E4B600",
  yellowLigtt: "#FFFAE6",
  yellow: "#FFE786",

  background: {
    default: "#FFFFFF",
    light: "#F9F9FF",
    dark: "#F3F4F6",
    disabled: "#E5E7EB",
    activeLight: "#EDEAFF",
    greenLight: "#D1FAE5",
    yellowDark: "#E4B600",
    yellowLigtt: "#FFFAE6",
    yellow: "#FFE786",
    white: "#FFFFFF",
    grey: "#6B7280"
  },

  text: {
    primary: "#917BD2",
    primaryDark: "#5B3CA1",
    primaryLight: "#B9AFE4",
    success: "#10B981",
    error: "#E4B600",
    warning: "#EF4444",
    info: "#3B82F6",
    secondary: "#374151",
    secondaryLight: "#6B7280",
    secondaryDark: "#111827",
    white: "#FFFFFF",
    grey: "#6B7280"
  },
  border: {
    default: "#D1D5DB",
    light: "#E5E7EB",
    dark: "#9CA3AF",
    blue: "#D1C9ED",
  }
};

export const buttons = {
  disabled: {
    backgroundColor: "#E5E7EB",
    color: "#99a1af",
    border: "none",
    cursor: "not-allowed",
    borderRadius: "8px",
    width: "100%",
    padding: "0.5rem 1rem",
    fontWeight: 500,
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    transition: "all 0.2s ease-in-out",
  },
  success: {
    backgroundColor: "#917BD2",
    color: "#FFFFFF",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
    width: "100%",
    padding: "0.5rem 1rem",
    fontWeight: 500,
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    transition: "all 0.2s ease-in-out",
  },
  focus: {
    boxShadow: "0 0 0 3px rgba(145, 123, 210, 0.4)",
    outline: "none",
  },
};

export const linkButton = {
  base: {
    color: "#3B82F6",
    textDecoration: "underline",
    fontWeight: 500,
    cursor: "pointer",
    transition: "color 0.2s ease-in-out",
  },
  hover: {
    color: colors.primaryDark,
  },
};

export const inputs = {
  base: {
    width: "100%",
    padding: "0.5rem 0.75rem",
    // border: "1px solid #D1D5DB",
    borderRadius: "6px",
    fontSize: "1rem",
    color: "#374151",
    outline: "none",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "all 0.2s ease-in-out",
    textAlign: "left",
    backgroundColor: "#FFFFFF",
    // shadows: ""
  },
  focus: {
    borderColor: "#917BD2",
    boxShadow: "0 0 0 2px rgba(145, 123, 210, 0.2)",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: 500,
    color: "#374151",
    marginBottom: "0.25rem",
    textAlign: "left",
  },
  required: {
    color: "#EF4444",
    // marginLeft: "0.25rem",
  },
};

export const socials = {
  icon: {
    color: "#000000",
    hoverColor: "#4B5563",
    transition: "color 0.2s ease-in-out",
    cursor: "pointer",
  },
  container: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },
};

// ✍️ Typography
export const typography = {
  // fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",

  h1: { fontSize: "2.3rem", fontWeight: 700, color: colors.primaryDark },
  h2: { fontSize: "2rem", fontWeight: 600, color: colors.primaryDark },
  h3: { fontSize: "1.75rem", fontWeight: 600, color: colors.primaryDark },
  h4: { fontSize: "1.5rem", fontWeight: 500, color: colors.primaryDark },
  h5: { fontSize: "1.25rem", fontWeight: 500, color: colors.primaryDark },
  h6: { fontSize: "12px", fontWeight: 500, color: colors.primaryDark },

  title1: { fontSize: "18px", fontWeight: 500, color: "#111827" },
  body1: { fontSize: "14px", fontWeight: 500, color: "#374151" },
  body2: { fontSize: "12px", fontWeight: 500, color: "#374151" },
  tableHeader: { fontSize: "16px", fontWeight: 500, color: "#4B5563" },
  tableBody: { fontSize: "16px", fontWeight: 400, color: "#111827" }
  // button: { fontSize: "0.875rem", fontWeight: 600, textTransform: "none" },
};

// 📏 Spacing
export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
};

// 🌑 Shadows
export const shadows = {
  none: "none",
  sm: "0px 1px 3px rgba(0,0,0,0.12)",
  md: "0px 3px 6px rgba(0,0,0,0.16)",
  lg: "0px 6px 12px rgba(0,0,0,0.2)",
  xl: "0px 12px 24px rgba(0,0,0,0.25)",
};

// 🔲 Border Radius
export const radius = {
  none: "0px",
  sm: "4px",
  md: "8px",
  lg: "16px",
  full: "9999px",
};

// 📱 Breakpoints (responsive design)
export const breakpoints = {
  xs: "0px",
  sm: "600px",
  md: "900px",
  lg: "1200px",
  xl: "1536px",
};
