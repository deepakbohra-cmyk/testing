import React from "react";
import { colors, typography } from "../../../styles/theme";
import StatusButton from "../../Common/buttons/StatusButton";

interface PrescriptionData {
  appointmentID: string;
  date: string;
  attendingDoctor: string;
  visitType: string;
  appointmentDuration: string;
}

interface OverviewProps {
  data: PrescriptionData;
}

interface DetailItemProps {
  label: string;
  value: string;
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value }) => (
  <div className="flex flex-col p-2 w-full sm:w-[45%] lg:w-[18%]">
    <div className="mb-1 text-sm sm:text-base" style={typography.body1}>
      {label}
    </div>
    <div
      className="text-sm sm:text-base font-medium text-gray-800 truncate"
      style={typography.title1}
    >
      {value}
    </div>
  </div>
);

const Overview: React.FC<OverviewProps> = ({ data }) => {
  return (
    <div
      className="p-4 border rounded-2xl"
      style={{
        backgroundColor: colors.background.dark,
        borderColor: colors.border.default,
      }}
    >
      {/* ===== Header ===== */}
      <div className="flex justify-between">
        <div
          className="border-l-4 px-2 mb-4"
          style={{
            ...typography.h5,
            fontWeight: typography.h2.fontWeight,
            color: colors.text.secondaryDark,
            borderColor: colors.primaryDark,
          }}
        >
          OVERVIEW
        </div>
        <div>
          <StatusButton status='Upcoming' />
        </div>
      </div>

      {/* ===== Responsive Detail Section ===== */}
      <div className="flex flex-wrap justify-between items-start gap-2 sm:gap-4">
        <DetailItem label="Appointment ID" value={data.appointmentID} />
        <DetailItem label="Date" value={data.date} />
        <DetailItem label="Attending Doctor" value={data.attendingDoctor} />
        <DetailItem label="Visit Type" value={data.visitType} />
        <DetailItem label="Duration" value={data.appointmentDuration} />
      </div>
    </div>
  );
};

export default Overview;
