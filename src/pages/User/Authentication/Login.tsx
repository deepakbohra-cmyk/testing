import React, { useState } from "react";
import AuthLayout from "../../../features/User/auth/AuthLayout";
import { typography } from "../../../styles/theme";
import InputField from "../../../components/Common/forms/InputField";
import SubmitButton from "../../../components/Common/buttons/SubmitButton";
import LinkButton from "../../../components/Common/buttons/LinkButton";
import { authAPI } from "../../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const data = await authAPI.loginUser(formData);
      console.log("Login success:");
      localStorage.setItem("authToken", data.jwtToken);
      navigate('/');
    } catch (err: any) {
      // setMessage(err.message);
      console.log("error message", err)
    }
  };

  const isDisabled = !formData.email || !formData.password;

  return (
    <AuthLayout>
      {/* Title */}
      <div className="text-3xl md:text-4xl mb-10 lg:text-left md:text-left" style={typography.h1}>
        Welcome to the Neuromed Portal
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full">
        <InputField
          label="Email ID"
          type="email"
          name="email"
          value={formData.email}
          placeholder="Enter your email ID here"
          onChange={handleChange}
          required
          error={errors.email}
        />

        <div className="relative w-full">
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            placeholder="Maximum 8 characters"
            onChange={handleChange}
            required
            error={errors.password}
          />
          <LinkButton
            to="/user/forgot-password"
            className="absolute right-0 top-12 mt-8 mr-1 text-sm"
          >
            Forgot Password?
          </LinkButton>
        </div>

        <div className="pt-16">
          <SubmitButton text="Continue" disabled={isDisabled} />
        </div>
      </form>

      {/* Sign up link */}
      <div className="text-center mt-4" style={typography.body1}>
        Not a user? <LinkButton to="/user/register">Sign Up</LinkButton>
      </div>

      {/* Terms */}
      <div
        className="text-center mt-3 leading-relaxed"
        style={typography.body2}
      >
        By continuing to your account you agree to our <br />
        <LinkButton to="/terms">Terms & Conditions</LinkButton> &{" "}
        <LinkButton to="/privacy">Privacy Policy</LinkButton>.
      </div>
    </AuthLayout>
  );
}
