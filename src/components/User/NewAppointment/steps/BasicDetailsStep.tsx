import { forwardRef, useEffect, useImperativeHandle, useState, type ForwardRefRenderFunction } from "react";
import InputField from "../../../Common/forms/InputField";
import { typography, colors } from "../../../../styles/theme";
import SelectField from "../../../Common/forms/SelectField";

interface StepProps {
  onNext: () => void;
  onPrevious: () => void;
  onValidityChange: (isValid: boolean) => void;
}

export interface AppointmentBasicDetailsStepRef {
  handleSubmit: () => void;
}

const BasicDetailsStep: ForwardRefRenderFunction<AppointmentBasicDetailsStepRef, StepProps> = ({ onValidityChange }, ref) => {
  const initialFormData = {
    patientId: "PA035829",
    fullName: "Elena Carter",
    email: "elena.carter@focalbeam.com",
    dateOfBirth: "",
    addressLine1: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  // const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const valid = Object.keys(formData).every(
      (key) => formData[key as keyof typeof formData].trim() !== ""
    );

    // setIsFormValid(valid);
    onValidityChange(!valid);
  }, [formData, onValidityChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const cities = ["Select city", "New York", "Los Angeles", "Chicago"];
  const states = ["Select state", "NY", "CA", "IL"];
  const countries = ["Select country", "USA", "Canada", "UK"];

  const handleSubmit = async () => {
    console.log("Final Appointment Details Data Ready for API:", formData);
    // API Call for appointment detils creation
  };

  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  return (
    <div className="px-4">
      {/* PERSONAL DETAILS SECTION */}
      <div className="border mb-8 rounded-xl" style={{ borderColor: colors.border.default }}>
        <div
          className="py-2 px-4 flex items-center justify-start border-b"
          style={{ ...typography.title1, borderColor: colors.border.default }}
        >
          PERSONAL DETAILS
        </div>

        <div className="mt-4 px-4 space-y-6">
          <div className="flex gap-4 flex-wrap">
            {/* Patient ID */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Patient ID"
                type="text"
                name="patientId"
                value={formData.patientId}
                onChange={() => { }}
                disabled
              />
            </div>

            {/* Full Name */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Full Name"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={() => { }}
                disabled
              />
            </div>

            {/* Email */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={() => { }}
                disabled
              />
            </div>

            {/* Date of Birth (Required) */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Date of Birth"
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                placeholder="dd/mm/yyyy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ADDRESS DETAILS SECTION */}
      <div className="border rounded-xl" style={{ borderColor: colors.border.default }}>
        <div
          className="py-2 px-4 flex items-center justify-start border-b"
          style={{ ...typography.title1, borderColor: colors.border.default }}
        >
          ADDRESS DETAILS
        </div>

        <div className="mt-4 px-4 space-y-6">
          {/* Address Line 1 */}
          <InputField
            label="Address Line 1"
            type="text"
            name="addressLine1"
            value={formData.addressLine1}
            onChange={handleChange}
            placeholder="Enter details here"
          />

          {/* City, State, Country, Zip Code in one line */}
          <div className="flex gap-4 flex-wrap">
            <SelectField
              name="city"
              label="City"
              value={formData.city}
              options={cities}
              required={false}
              onChange={handleChange}
            />

            <SelectField
              name="state"
              label="State"
              value={formData.state}
              options={states}
              required={false}
              onChange={handleChange}
            />

            <SelectField
              name="country"
              label="Country"
              value={formData.country}
              options={countries}
              required={false}
              onChange={handleChange}
            />

            <div className="flex-1 min-w-[150px]">
              <InputField
                label="Zip Code"
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="Enter code here"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default forwardRef(BasicDetailsStep);