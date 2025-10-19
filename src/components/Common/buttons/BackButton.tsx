import { useState } from "react";
import { colors } from "../../../styles/theme";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6"; // back arrow icon

interface BackButtonProps {
  to: string;
}

export default function BackButton({ to }: BackButtonProps) {
  const [isHover, setIsHover] = useState(false);
  const navigate = useNavigate();

  let buttonStyle: React.CSSProperties = {
    color: colors.secondary, // default text color
    fontWeight: "normal",  // default font weight
    background: "transparent",
    border: "none",
    cursor: "pointer",
  };

  if (isHover) {
    buttonStyle = {
      ...buttonStyle,
      fontWeight: "bold",      // only bold on hover
      color: colors.secondaryDark,
    };
  }

  const handleClick = () => {
    navigate(to);
  };

  return (
    <button
      type="button"
      style={{
        ...buttonStyle,
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <FaArrowLeft /> Back
    </button>
  );
}
