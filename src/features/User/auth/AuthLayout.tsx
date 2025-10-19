import React from "react";
import { colors } from "../../../styles/theme";
import AuthHeader from "./components/AuthHeader";
import logInImage from "../../../assets/images/login.svg";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url(/background.png)" }}
      ></div>

      {/* Overlay with opacity */}
      <div
        className="absolute inset-0 z-10"
        style={{ backgroundColor: colors.background.light, opacity: 0.6 }}
      ></div>

      {/* Main Content */}
      <div className="relative z-20 flex min-h-screen w-full">
        {/* Left Section - Form Area */}
        <div className="flex flex-col flex-grow px-6 sm:px-12 md:px-12 lg:px-1">
          <div className="flex justify-center mt-10 lg:m-10 2xl:px-20">
            <div className="flex flex-col flex-grow">
              <AuthHeader />
              <main className="flex flex-col justify-center mt-12 w-full max-w-5xl">
                {children}
              </main>
            </div>
          </div>
        </div>

        {/* Right Section - Image Area */}
        <div className="hidden lg:flex h-screen flex-shrink-0">
          <img
            src={logInImage}
            alt="Happy family"
            className="h-screen w-auto object-contain flex-shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
