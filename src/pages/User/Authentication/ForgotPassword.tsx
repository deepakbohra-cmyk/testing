import React, { useState } from "react";
import AuthLayout from "../../../features/User/auth/AuthLayout";
import { typography } from "../../../styles/theme";
import InputField from "../../../components/Common/forms/InputField";
import SubmitButton from "../../../components/Common/buttons/SubmitButton";
import BackButton from "../../../components/Common/buttons/BackButton";
import SuccessScreen from "../../../components/User/SuccessScreen";

export default function ForgotPassword() {
  const [formData, setFormData] = useState({ email: "" });
  const [errors, setErrors] = useState<{ email?: string; }>({});
  const [sendEmail, setSendEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: { email?: string } = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Forgot password submitted:", formData);
      // Call API
      setSendEmail(true);
    }
  };

  return (
    <AuthLayout>
      {!sendEmail ? (
        <>
          <div className="mb-2">
            <BackButton to="/user/login" />
          </div>
          {/* Title */}
          <div className="text-3xl md:text-4xl mb-2 text-left" style={typography.h1}>
            Forgot Password
          </div>

          <div className="mb-10 text-left" style={typography.body1}>
            Reset your password and regain access to Neuromed Portal.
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

            <div className="pt-16">
              <SubmitButton text="Send Link" disabled={!formData.email} />
            </div>
          </form>
        </>
      ) : (
        <SuccessScreen email={formData.email} type="sendMail" />
      )
      }
    </AuthLayout>
  );
}