import { type FC, useState } from "react";
import { colors, typography } from "../../../styles/theme";
import SelectField from "../forms/SelectField";
import SelectButton from "../buttons/SelectButton";
import SubmitButton from "../buttons/SubmitButton";

interface ReorderFormPopupProps {
  onClose: () => void;
  onSubmit: () => void;
}

const ReorderFormPopup: FC<ReorderFormPopupProps> = ({ onClose, onSubmit }) => {
  const [preferredService, setPreferredService] = useState("");
  const [duration, setDuration] = useState("");
  const [pharmacy, setPharmacy] = useState("");

  const isFormValid = preferredService && duration && pharmacy;

  const handleSubmit = () => {
    if (isFormValid) {
      console.log("Form submitted successfully!");
      onSubmit();
      onClose();
    } else {
      console.warn("Please fill all fields before submitting.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-opacity-30 backdrop-blur-sm"
        style={{ backgroundColor: colors.background.light }}
      />

      {/* Popup Box */}
      <div
        className="relative p-1 shadow-2xl w-full max-w-4xl mx-4 rounded-lg"
        style={{ backgroundColor: colors.background.default }}
      >
        {/* Header */}
        <div
          className="p-4 mb-2"
          style={{
            ...typography.h4,
            fontWeight: 700,
            color: colors.text.secondaryDark,
            borderBottom: `1px solid ${colors.border.light}`,
          }}
        >
          Reorder Prescription
        </div>

        {/* Body */}
        <div className="flex flex-col space-y-6 p-4">
          <p style={{ color: colors.text.secondary }}>
            The prescription request will be sent to the attending doctor in
            order to get a confirmation.
          </p>

          <div className="flex flex-col space-y-6">
            {/* Preferred Service & Duration */}
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <SelectField
                name="preferredService"
                label="Preferred Service"
                value={preferredService}
                options={[
                  "Select your preference",
                  "Home Delivery",
                  "In-Store Pickup",
                ]}
                required
                onChange={(e) => setPreferredService(e.target.value)}
              />
              <SelectField
                name="duration"
                label="Duration"
                value={duration}
                options={[
                  "Select prescription duration",
                  "1 Week",
                  "2 Weeks",
                  "1 Month",
                ]}
                required
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>

            {/* Pharmacy */}
            <div className="w-full">
              <SelectField
                name="pharmacy"
                label="Pharmacy"
                value={pharmacy}
                options={[
                  "Select pharmacy",
                  "City Pharmacy",
                  "MedPlus",
                  "Apollo Pharmacy",
                ]}
                required
                onChange={(e) => setPharmacy(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex justify-end pt-6 border-t mt-8 p-4 space-x-4"
          style={{ borderColor: colors.border.default }}
        >
          <div className="flex justify-end gap-4">
            {/* Discard Button */}
            <SelectButton text="Discard" selected={false} onClick={onClose} />

            {/* Submit Button */}
            <SubmitButton
              text="Submit"
              disabled={!isFormValid}
              onClick={handleSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReorderFormPopup;
