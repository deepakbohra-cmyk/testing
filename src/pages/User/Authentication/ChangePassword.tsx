import React, { useState } from "react";
import AuthLayout from "../../../features/User/auth/AuthLayout";
import { typography } from "../../../styles/theme";
import InputField from "../../../components/Common/forms/InputField";
import SubmitButton from "../../../components/Common/buttons/SubmitButton";
import SuccessScreen from "../../../components/User/SuccessScreen";

export default function ChangePassword() {
  const [formData, setFormData] = useState({ password: "", confirm_password: "" });
  const [errors, setErrors] = useState<{ password?: string; confirm_password?: string }>({});
  const [changedPassword, setChangedPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors: { password?: string; confirm_password?: string } = {};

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Changed Password submitted:", formData);
      // Call API
      setChangedPassword(true);
    }
  };

  const isDisabled = !formData.password || !formData.confirm_password;

  return (
    <AuthLayout>
      {!changedPassword ? (
        <>
          {/* Title */}
          <div className="text-3xl md:text-4xl mb-4 text-left" style={typography.h1}>
            Change Password
          </div>

          <div className="mb-10 text-left" style={typography.body1}>
            Reset your password and regain access to Neuromed Portal.
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 w-full">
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
              <SubmitButton text="Change Password" disabled={isDisabled} />
            </div>
          </form>
        </>
      ) : (
        <SuccessScreen type="changedPassword" />
      )
      }
    </AuthLayout>
  );
}
