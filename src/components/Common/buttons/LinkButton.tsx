import React from "react";
import { Link } from "react-router-dom";
import { linkButton } from "../../../styles/theme";

interface LinkButtonProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

export default function LinkButton({ to, children, className = "" }: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={`${className}`}
      style={linkButton.base}
      onMouseEnter={(e) => (e.currentTarget.style.color = linkButton.hover.color)}
      onMouseLeave={(e) => (e.currentTarget.style.color = linkButton.base.color)}
    >
      {children}
    </Link>
  );
}
