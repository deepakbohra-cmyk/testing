import { useState } from "react";
import { colors } from "../../../styles/theme";

interface ResendButtonProps {
  text: string;
}

export default function ResendButton({ text }: ResendButtonProps) {
  const [isHover, setIsHover] = useState(false);

  const baseStyle: React.CSSProperties = {
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    fontWeight: 500,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1), 0 -4px 6px rgba(0,0,0,0.1)", 
    transition: "all 0.2s ease-in-out",
    width: "100%",
    backgroundColor: isHover ? colors.background.light : colors.background.default,
    color: colors.text.primary,
  };

  return (
    <button
      type="button"
      style={{ ...baseStyle }}
      className="shadow-lg"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {text}
    </button>
  );
}
