import React, { useState } from "react";
import { Link } from "react-router-dom";
import { colors } from "../../styles/theme";
import InputField from "../../components/Common/forms/InputField";
import SubmitButton from "../../components/Common/buttons/SubmitButton";
import AuthLayout from "../../features/Consultant/auth/AuthLayout";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isDisabled = !formData.email || !formData.password;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDisabled) console.log("Login submitted:", formData);
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-lg rounded-xl shadow-lg p-8" style={{ backgroundColor: colors.background.default }}>
        {/* Title */}
        <h2 className="text-2xl font-bold mb-2" style={{ color: colors.text.primaryDark }}>
          Welcome to the Neuromed Portal
        </h2>
        <p className="text-sm mb-6 text-gray-600 text-left">
          Please log in with your credentials to securely access patient records,
          schedules, and clinical tools.{" "}
          <span className="italic text-purple-600">Authorized users only.</span>
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email ID"
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter your email ID here"
            onChange={handleChange}
            required
          />
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter your password here"
            onChange={handleChange}
            required
          />  

          {/* Forgot Password */}
          <div className="flex justify-end mb-3">
            <Link to="/consultant/forgot-password" className="text-sm text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <SubmitButton text="Sign In" disabled={isDisabled} />
        </form>

        {/* Terms */}
        <p className="text-xs text-center mt-4 text-gray-500">
          By continuing you agree to our{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a> and{" "}
          <a href="/terms" className="text-blue-600 hover:underline">Terms & Conditions</a>
        </p>
      </div>
    </AuthLayout>
  );
}