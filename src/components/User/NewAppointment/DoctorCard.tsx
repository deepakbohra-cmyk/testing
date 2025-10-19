import React from "react";
import DashedLine from "../../Common/Lines/DashedLine";
import { colors, typography } from "../../../styles/theme";
import { MdOutlineSchool } from "react-icons/md";
import { LuClipboardPlus } from "react-icons/lu";
import SelectButton from "../../Common/buttons/SelectButton";
import doctorImage from "../../../assets/images/b9cea6cb7ac85609c56c1acf7bafb1e4e5e249a2.jpg"

interface DoctorData {
  id: number;
  name: string;
  email: string;
  qualifications: string;
  role: string;
  imageUrl: string;
}

interface DoctorCardProps {
  doctor: DoctorData;
  selectedDoctor: boolean;
  filtered_doctors: boolean;
  onSelect: () => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, selectedDoctor, filtered_doctors, onSelect }) => {
  return (
    <div
      className="w-full shadow-lg rounded-2xl p-3 border flex flex-col justify-between transition-transform duration-300 hover:shadow-xl h-full min-h-xl"
      style={{
        borderColor: colors.background.disabled,
        backgroundColor: colors.background.white,
      }}
    >
      {/* Header Section: Image, Name, and Email */}
      <div className="flex items-center mb-3">
        <div className="relative w-16 h-16 mr-4 flex-shrink-0">
          <img
            className="w-full h-full rounded-full object-cover border-2"
            src={doctorImage}
            alt={doctor.name}
            style={{ borderColor: colors.background.disabled }}
          />
        </div>

        <div className="min-w-0">
          <div
            className="text-lg sm:text-xl text-left"
            style={{ ...typography.h5, color: colors.text.secondaryDark }}
          >
            {doctor.name}
          </div>
          <p
            className="text-sm sm:text-base text-left"
            style={{ color: colors.text.grey }}
          >
            {doctor.email}
          </p>
        </div>
      </div>

      <DashedLine />

      {/* Qualifications */}
      <div className="flex items-start mb-3 gap-2">
        <MdOutlineSchool
          className="text-xl sm:text-2xl flex-shrink-0"
          style={{ color: colors.primary }}
        />
        <p
          className="text-sm sm:text-base text-left leading-snug"
          style={typography.body1}
        >
          {doctor.qualifications}
        </p>
      </div>

      {/* Role */}
      <div className="flex items-start mb-3 gap-2">
        <LuClipboardPlus
          className="text-lg sm:text-xl flex-shrink-0"
          style={{ color: colors.primary }}
        />
        <p
          className="text-sm sm:text-base text-left leading-snug"
          style={typography.body1}
        >
          {doctor.role}
        </p>
      </div>

      {
        filtered_doctors && (
          <div className="flex justify-center items-center space-x-4 p-4">
            {/* Right Button (Unselected) */}
            <div className="flex-1 max-w-sm">
              <SelectButton
                text={selectedDoctor ? "Selected Doctor" : "Select This Doctor"}
                selected={selectedDoctor}
                onClick={onSelect}
              />
            </div>
          </div>
        )
      }
    </div>
  );
};

export default DoctorCard;
