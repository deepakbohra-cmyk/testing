import React from "react";
import { colors } from "../../../styles/theme";
import AuthHeader from "./components/AuthHeader";
import AuthFooter from "./components/AuthFooter";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div
      className="flex flex-col min-h-screen"
      style={{
        backgroundColor: colors.background.default,
        backgroundImage: 'url(/background.png)',
      }}
    >
      <div
        className="absolute inset-0 opacity-60 z-0"
        style={{ backgroundColor: colors.background.light }}
      ></div>
            
      {/* Header */}
      <AuthHeader />

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center">
        {children}
      </main>

      {/* Footer */}
      <AuthFooter />
    </div>
  );
}
