import { useState } from "react";
import { buttons, colors } from "../../../styles/theme";

interface SubmitButtonProps {
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}

export default function SubmitButton({ text, disabled = false, onClick }: SubmitButtonProps) {
  const [isHover, setIsHover] = useState(false);

  let buttonStyle = disabled ? buttons.disabled : buttons.success;

  if (isHover && !disabled) {
    buttonStyle = {
      ...buttonStyle,
      backgroundColor: colors.primaryDark,
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
    };
  }

  return (
    <button
      type="submit"
      disabled={disabled}
      style={buttonStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {text}
    </button>
  );
}
