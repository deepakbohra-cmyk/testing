import { useState } from "react";
import { colors } from "../../../styles/theme";

interface StatusButtonProps {
  status: "Confirmed" | "Pending" | "Cancelled" | "Delivered" | "Upcoming";
}

export default function StatusButton({ status }: StatusButtonProps) {
  const [isHover, setIsHover] = useState(false);

  const statusKey = status.toUpperCase();

  const statusStyles: Record<string, React.CSSProperties> = {
    CONFIRMED: {
      backgroundColor: colors.greenLight,
      color: colors.success,
      border: `1px solid ${colors.success}`,
    },
    COMPLETED: {
      backgroundColor: colors.greenLight,
      color: colors.success,
      border: `1px solid ${colors.success}`,
    },
    DELIVERED: {
      backgroundColor: colors.greenLight,
      color: colors.success,
      border: `1px solid ${colors.success}`,
    },
    PENDING: {
      backgroundColor: "#FFFAE6",
      color: "#E4B600",
      border: `1px solid ${colors.background.yellowDark}`,
    },
    CANCELLED: {
      backgroundColor: "#FFF2F2",
      color: colors.error,
      border: "2px solid #F9E2E2",
    },
    UPCOMING: {
      backgroundColor: "#EEF8FF", 
      color: "#3B82F6",
      border: "1px solid #CEE0EF",
    },
  };

  const hoverStyles: Record<string, React.CSSProperties> = {
    CONFIRMED: { backgroundColor: colors.success, color: "#FFFFFF" },
    DELIVERED: { backgroundColor: colors.success, color: "#FFFFFF" },
    PENDING: { backgroundColor: colors.info, color: "#000000" },
    CANCELLED: { backgroundColor: colors.error, color: "#FFFFFF" },
    UPCOMING: { backgroundColor: "#0B69FF", color: "#FFFFFF" },
  };

  const buttonStyle: React.CSSProperties = {
    ...statusStyles[statusKey],
    ...(isHover ? hoverStyles[statusKey] : {}),
    padding: "3px 8px",
    fontSize: 14,
    fontWeight: 500,
    width: 100,
    cursor: "default",
    textTransform: "uppercase",
    transition: "background-color 0.2s ease, box-shadow 0.2s ease",
    borderRadius: 6,
  };

  return (
    <button
      style={buttonStyle}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      disabled
    >
      {status.toUpperCase()}
    </button>
  );
}
