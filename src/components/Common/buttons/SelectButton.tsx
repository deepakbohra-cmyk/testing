import { colors } from "../../../styles/theme";
import { FaCheckCircle } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

interface SelectButtonProps {
  text: string;
  selected?: boolean;
  onClick?: () => void;
}

export default function SelectButton({ text, selected = false, onClick }: SelectButtonProps) {

  return (
    <button
      type="button"
      className={`
        flex items-center justify-center 
        w-full
        py-1
        px-3
        rounded
        border
        transition-colors duration-200
        shadow-sm
      `}
      style={{
        backgroundColor: selected ? colors.background.activeLight : colors.background.light,
        borderColor: selected ? colors.border.blue : colors.border.light,
        color: selected ? colors.text.primaryDark : colors.text.primary,
        fontSize: 16,
        fontWeight: 600,
      }}
      onClick={onClick}
    >
      {
        text === "Selected Doctor" ? (
          <FaCheckCircle className="mr-2 size-4" />
        ) : text === "Select This Doctor" ? (
          <FaPlus className="mr-2 size-4" />
        ) : null
      }
      {text}
    </button>
  );
}