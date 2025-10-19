import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
  type ForwardRefRenderFunction,
} from "react";
import InputField from "../../../Common/forms/InputField";
import { typography, colors } from "../../../../styles/theme";

interface StepProps {
  onNext: () => void;
  onPrevious: () => void;
  onValidityChange: (isValid: boolean) => void;
}

export interface AppointmentMedicalDetailsStepRef {
  handleSubmit: () => void;
}

const MedicalDetailsStep: ForwardRefRenderFunction<
  AppointmentMedicalDetailsStepRef,
  StepProps
> = ({ onNext, onValidityChange }, ref) => {
  const initialFormData = {
    weight: "",
    bloodPressure: "",
    heartRate: "",
    dateOfReadings: "",
    doctorName: "",
    clinicName: "",
    addressLine1: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    const allFieldsFilled = Object.keys(formData).every(
      (key) => formData[key as keyof typeof formData].trim() !== ""
    );

    onValidityChange(!allFieldsFilled);
  }, [formData, onValidityChange]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    console.log("Medical Details Data Ready for API:", formData);
    onNext();
  };

  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  return (
    <div className="px-4">
      {/* MEDICAL DETAILS SECTION */}
      <div
        className="border mb-8 rounded-xl"
        style={{ borderColor: colors.border.default }}
      >
        <div
          className="py-2 px-4 flex items-center justify-start border-b"
          style={{ ...typography.title1, borderColor: colors.border.default }}
        >
          MEDICAL DETAILS
        </div>

        <div className="mt-4 px-4 space-y-6">
          <div className="flex gap-4 flex-wrap">
            {/* Weight */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Weight "
                type="text"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                placeholder="Enter your weight here"
                suffix="kg"
              />
            </div>

            {/* Blood Pressure */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Blood Pressure "
                type="text"
                name="bloodPressure"
                value={formData.bloodPressure}
                onChange={handleChange}
                required
                placeholder="Enter details here"
                suffix="mm Hg"
              />
            </div>

            {/* Heart Rate */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Heart Rate "
                type="text"
                name="heartRate"
                value={formData.heartRate}
                onChange={handleChange}
                required
                placeholder="Enter rate here"
                suffix="bpm"
              />
            </div>

            {/* Date of Readings */}
            <div className="flex-1 min-w-[200px]">
              <InputField
                label="Date of Readings "
                type="date"
                name="dateOfReadings"
                value={formData.dateOfReadings}
                onChange={handleChange}
                required
                placeholder="dd/mm/yyyy"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="border rounded-xl"
        style={{ borderColor: colors.border.default }}
      >
        <div
          className="py-2 px-4 flex items-center justify-start border-b"
          style={{ ...typography.title1, borderColor: colors.border.default }}
        >
          GP DETAILS
        </div>

        <div className="mt-4 px-4 space-y-6">
          <div className="flex gap-4 flex-wrap">
            {/* Doctor's Name */}
            <div className="flex-1 min-w-[300px]">
              <InputField
                label="Doctor's Name "
                type="text"
                name="doctorName"
                value={formData.doctorName}
                onChange={handleChange}
                required
                placeholder="Enter doctor's name"
              />
            </div>

            {/* Clinic Name */}
            <div className="flex-1 min-w-[300px]">
              <InputField
                label="Clinic Name "
                type="text"
                name="clinicName"
                value={formData.clinicName}
                onChange={handleChange}
                required
                placeholder="Enter clinic name here"
              />
            </div>
          </div>

          {/* Address Line 1 */}
          <InputField
            label="Address Line 1 "
            type="text"
            name="addressLine1"
            value={formData.addressLine1}
            onChange={handleChange}
            required
            placeholder="Enter details here"
          />
        </div>
      </div>
    </div>
  );
};

export default forwardRef(MedicalDetailsStep);