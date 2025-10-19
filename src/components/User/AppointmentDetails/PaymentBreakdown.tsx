import React from "react";
import { colors, typography } from "../../../styles/theme";
import { RxDividerVertical } from "react-icons/rx";
import { LiaDownloadSolid } from "react-icons/lia";
import StatusButton from "../../Common/buttons/StatusButton";

interface Payment {
  id: number;
  invoiceId: string;
  dueDate: string;
  description: string;
  invoiceTotal: string;
  status: "Confirmed";
}

interface PaymentsProps {
  payments: Payment[];
}

const headers = ["ID", "DUE DATE", "DESCRIPTION", "INVOICE TOTAL", "STATUS"];

const columnWidths = {
  serial: "80px",
  id: "120px",
  dueDate: "150px",
  description: "1fr",
  invoiceTotal: "150px",
  status: "180px",
  download: "120px",
};

const PaymentBreakdown: React.FC<PaymentsProps> = ({ payments }) => {
  const hasData = payments.length > 0;

  return (
    <div
      className="p-4 border rounded-2xl mt-6"
      style={{
        backgroundColor: colors.background.default,
        borderColor: colors.border.default,
      }}
    >

      <div className="">
        {/* Title */}
        <div
          className="border-l-4 px-2 mb-3"
          style={{
            ...typography.h5,
            fontWeight: typography.h2.fontWeight,
            color: colors.text.secondaryDark,
            borderColor: colors.primaryDark,
          }}
        >
          PAYMENT BREAKDOWN
        </div>

        {/* Table Wrapper */}
        <div
          className="flex-1 rounded-xl overflow-x-auto border"
          style={{ borderColor: colors.border.default }}
        >
          {/* Table Header */}
          <div
            className="grid border-b"
            style={{
              gridTemplateColumns: `${columnWidths.serial} ${columnWidths.id} ${columnWidths.dueDate} ${columnWidths.description} ${columnWidths.invoiceTotal} ${columnWidths.status} ${columnWidths.download}`,
              borderColor: colors.border.light,
            }}
          >
            {/* # Column */}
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

            {/* Dynamic Headers */}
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

            {/* DOWNLOAD Header */}
            <div
              className="py-4 flex items-center justify-center text-left whitespace-nowrap"
              style={{
                ...typography.tableHeader,
                backgroundColor: colors.background.dark,
              }}
            >
              <RxDividerVertical
                size={22}
                className="-ml-20"
                style={{ color: colors.border.default }}
              />
            </div>
          </div>

          {/* Table Body */}
          {hasData ? (
            <div>
              {payments.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="grid border-b last:border-0"
                  style={{
                    gridTemplateColumns: `${columnWidths.serial} ${columnWidths.id} ${columnWidths.dueDate} ${columnWidths.description} ${columnWidths.invoiceTotal} ${columnWidths.status} ${columnWidths.download}`,
                    borderColor: colors.border.light,
                    backgroundColor: colors.background.white
                  }}
                >
                  {/* Serial Number */}
                  <div className="py-3 flex items-center justify-center text-gray-700 text-sm font-normal">
                    {rowIndex + 1}
                  </div>

                  {/* Dynamic Columns */}
                  <div className="py-3 px-4 flex items-center whitespace-nowrap text-left" style={typography.tableBody}>
                    {row.id ?? "-"}
                  </div>
                  <div className="py-3 px-4 flex items-center whitespace-nowrap text-left" style={typography.tableBody}>
                    {row.dueDate ?? "-"}
                  </div>
                  <div className="py-3 px-4 flex items-center whitespace-nowrap text-left" style={typography.tableBody}>
                    {row.description ?? "-"}
                  </div>
                  <div className="py-3 px-4 flex items-center whitespace-nowrap text-left" style={typography.tableBody}>
                    {row.invoiceTotal ?? "-"}
                  </div>

                  {/* STATUS Column with StatusButton */}
                  <div className="py-3 px-4 flex items-center whitespace-nowrap text-left" style={typography.tableBody}>
                    <StatusButton status={row.status} />
                  </div>

                  {/* DOWNLOAD Column */}
                  <div className="py-3 px-4 flex items-center justify-center space-x-3">
                    <div className="rounded-full p-1 border items-center cursor-pointer" style={{ borderColor: colors.border.default, color: colors.text.secondaryDark }}>
                      <LiaDownloadSolid size={16} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="flex flex-col items-center justify-center py-16 space-y-3 text-center"
              style={{ height: "20vh" }}
            >
              <div style={{ ...typography.h4, color: colors.text.secondaryDark }}>No Payments Found</div>
            </div>
          )}
        </div>
      </div>
    </div>

  );
};

export default PaymentBreakdown;
