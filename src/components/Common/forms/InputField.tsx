import React, { useState } from "react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { colors, inputs } from "../../../styles/theme";

interface InputFieldProps {
  label: string;
  type?: string;
  name: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  suffix?: string;
}

export default function InputField({
  label,
  type = "text",
  name,
  value,
  placeholder,
  onChange,
  required = false,
  disabled = false,
  error,
  suffix
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-4">
      <label htmlFor={name} style={inputs.label as React.CSSProperties}>
        {label} {required && <span style={inputs.required}>*</span>}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && showPassword ? "text" : type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          required={required}
          disabled={disabled}
          style={{
            ...inputs.base,
            borderColor: error ? colors.error : '',
            backgroundColor: disabled ? colors.background.disabled : inputs.base.backgroundColor,
            cursor: disabled ? "not-allowed" : "text",
          } as React.CSSProperties}
        />
        {suffix && (
          <span className="absolute right-0 top-0 h-full flex items-center pr-3 text-sm" style={{color: colors.text.grey}}>
            {suffix}
          </span>
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 text-black-500 text-md"
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </button>
        )}
      </div>
      {error && (
        <div
          className="mt-1 text-left"
          style={{ color: colors.error, fontSize: "0.875rem" }}
        >
          {error}
        </div>
      )}
    </div>
  );
}