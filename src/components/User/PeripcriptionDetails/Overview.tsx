import React from "react";
import { colors, typography } from "../../../styles/theme";

interface PrescriptionData {
  requestID: string;
  date: string;
  prescribedBy: string;
  patientName: string;
  prescriptionDuration: string;
}

interface OverviewProps {
  data: PrescriptionData;
}

interface DetailItemProps {
  label: string;
  value: string;
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value }) => (
  <div className="flex flex-col p-2">
    <div className="mb-1" style={typography.body1}>
      {label}
    </div>
    <div style={typography.title1}>{value}</div>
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
      <div
        className="border-l-4 px-2"
        style={{
          ...typography.h5,
          fontWeight: typography.h2.fontWeight,
          color: colors.text.secondaryDark,
          borderColor: colors.primaryDark
        }}
      >
        OVERVIEW
      </div>

      <div className="flex flex-wrap justify-between items-start pb-4 mt-6">
        <DetailItem label="Request ID" value={data.requestID} />
        <DetailItem label="Date" value={data.date} />
        <DetailItem label="Prescribed By" value={data.prescribedBy} />
        <DetailItem label="Patient Name" value={data.patientName} />
        <DetailItem
          label="Prescription Duration"
          value={data.prescriptionDuration}
        />
      </div>
    </div>
  );
};

export default Overview;
