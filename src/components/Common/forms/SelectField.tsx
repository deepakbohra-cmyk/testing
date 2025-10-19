import type { FC } from "react";
import { colors, inputs, typography } from "../../../styles/theme";

interface SelectFieldProps {
  name: string;
  label: string;
  value: string;
  options: string[];
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectField: FC<SelectFieldProps> = ({
  name,
  label,
  value,
  options,
  required = false,
  onChange,
}) => {
  return (
    <div className="flex-1 min-w-[150px] text-left">
      <label
        htmlFor={name}
        style={{
          ...typography.body1,
          color: colors.text.grey,
          display: "block",
          marginBottom: "0.25rem",
        }}
      >
        {label} {required && <span style={inputs.required}>*</span>}
      </label>
      <select
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "0.5rem 0.75rem",
          borderRadius: "6px",
          fontSize: "1rem",
          outline: "none",
          border: `1px solid ${colors.border.light}`,
          backgroundColor: colors.background.default,
          color:
            value.startsWith("Select") || value === ""
              ? colors.text.grey
              : colors.text.secondary,
        }}
      >
        {options.map((option) => (
          <option key={option} value={option === options[0] ? "" : option} disabled={option === options[0]}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
