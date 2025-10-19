import React from "react";
import { colors, typography } from "../../../styles/theme";
import { RxDividerVertical } from "react-icons/rx";

interface Medicine {
  [key: string]: string;
}

interface MedicinesProps {
  medicines: Medicine[];
}

const headers = ["ID", "MEDICINE NAME", "PRESCRIBED DOSE", "FREQUENCY"];

const Medicines: React.FC<MedicinesProps> = ({ medicines }) => {
  const hasData = medicines.length > 0;

  return (
    <div className="mt-6">
      <div
        className="border-l-4 px-2 mb-3"
        style={{
          ...typography.h5,
          fontWeight: typography.h2.fontWeight,
          color: colors.text.secondaryDark,
          borderColor: colors.primaryDark
        }}
      >
        Total Medicines ({medicines.length.toString().padStart(2, "0")})
      </div>

      <div
        className="flex-1 rounded-xl overflow-x-auto border"
        style={{
          borderColor: colors.border.default,
        }}
      >
        {/* Table Header */}
        <div
          className="grid border-b"
          style={{
            gridTemplateColumns: `80px repeat(${headers.length}, minmax(150px, 1fr))`,
            borderColor: colors.border.light,
          }}
        >
          {/* Static # column */}
          <div
            className="py-4 flex items-center justify-center"
            style={{
              ...typography.body1,
              color: colors.text.grey,
              backgroundColor: colors.background.dark,
            }}
          >
            #
          </div>

          {/* Dynamic headers */}
          {headers.map((header, index) => (
            <div
              key={index}
              className="py-4 flex items-center text-left whitespace-nowrap"
              style={{
                ...typography.tableHeader,
                backgroundColor: colors.background.dark,
              }}
            >
              <RxDividerVertical
                size={22}
                className="-ml-2"
                style={{ color: colors.border.default }}
              />
              <span className="ml-1">{header}</span>
            </div>
          ))}
        </div>

        {/* Table Body */}
        {hasData && (
          <div>
            {medicines.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid border-b last:border-0"
                style={{
                  gridTemplateColumns: `80px repeat(${headers.length}, minmax(150px, 1fr))`,
                  borderColor: colors.border.light,
                }}
              >
                {/* Static Serial Number */}
                <div className="py-3 flex items-center justify-center text-gray-700 text-sm font-normal">
                  {rowIndex + 1}
                </div>

                {/* Other Columns */}
                {headers.map((header, colIndex) => (
                  <div
                    key={colIndex}
                    className="py-3 px-4 flex items-center whitespace-nowrap text-left"
                    style={typography.tableBody}
                  >
                    {row[header] ?? "-"}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Medicines;
