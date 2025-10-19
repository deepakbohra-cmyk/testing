import React, { useState } from "react";
import AuthLayout from "../../../features/User/auth/AuthLayout";
import { typography } from "../../../styles/theme";
import InputField from "../../../components/Common/forms/InputField";
import SubmitButton from "../../../components/Common/buttons/SubmitButton";
import LinkButton from "../../../components/Common/buttons/LinkButton";
import { authAPI } from "../../../services/authService";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = "First name is required.";
    }
    if (!formData.last_name.trim()) {
      newErrors.last_name = "Last name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    if (!formData.confirm_password) {
      newErrors.confirm_password = "Confirm password is required.";
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "The passwords don’t match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (validateForm()) {
  //     console.log("Signup submitted:", formData);
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const payload = {
          firstName: formData.first_name,
          lastName: formData.last_name,
          email: formData.email,
          password: formData.password,
          roles: ["USER"],
        };

        const data = await authAPI.registerUser(payload);
        console.log("Registration success:", data);
        localStorage.setItem("authToken", data.jwtToken);
        navigate('/');
      } catch (err: any) {
        console.error("Registration error:", err.message);
        alert(err.message)
      }
    }
  };

  const isDisabled =
    !formData.email ||
    !formData.password ||
    !formData.first_name ||
    !formData.last_name ||
    !formData.confirm_password;

  return (
    <AuthLayout>
      {/* Title */}
      <div className="text-3xl md:text-4xl mb-10 lg:text-left md:text-left" style={typography.h1}>
        Welcome to the Neuromed Portal
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <InputField
              label="First Name"
              type="text"
              name="first_name"
              value={formData.first_name}
              placeholder="Enter first name here"
              onChange={handleChange}
              required
              error={errors.first_name}
            />
          </div>
          <div className="flex-1">
            <InputField
              label="Last Name"
              type="text"
              name="last_name"
              value={formData.last_name}
              placeholder="Enter last name here"
              onChange={handleChange}
              required
              error={errors.last_name}
            />
          </div>
        </div>

        <div>
          <InputField
            label="Email ID"
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter your email ID here"
            onChange={handleChange}
            required
            error={errors.last_name}
          />
        </div>

        <div>
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            placeholder="Minimum 8 characters"
            onChange={handleChange}
            required
            error={errors.password}
          />
        </div>

        <div>
          <InputField
            label="Confirm Password"
            type="password"
            name="confirm_password"
            value={formData.confirm_password}
            placeholder="Minimum 8 characters"
            onChange={handleChange}
            required
            error={errors.confirm_password}
          />

        </div>

        <div className="pt-16">
          <SubmitButton text="Continue" disabled={isDisabled} />
        </div>
      </form>

      {/* Sign in link */}
      <div className="text-center mt-4" style={typography.body1}>
        Already a user? <LinkButton to="/user/login">Sign In</LinkButton>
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
