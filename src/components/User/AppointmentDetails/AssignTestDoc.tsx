import React from "react";
import { colors, typography } from "../../../styles/theme";
import { RxDividerVertical } from "react-icons/rx";
import { FaPaperclip } from "react-icons/fa6";

interface AssignTestDoc {
  [key: string]: string;
}

interface AssignTestDocsProps {
  assignTestDocs: AssignTestDoc[];
}

const headers = ["ID", "DATE", "NAME"];

const AssignTestDoc: React.FC<AssignTestDocsProps> = ({ assignTestDocs }) => {
  const hasData = assignTestDocs.length > 0;

  const handleViewAttachment = (id: string) => {
    console.log("View attachment for:", id);
    // Add logic to open modal or navigate
  };

  return (
    <div className="mt-1">
      {/* ===== Title ===== */}
      <div
        className="border-l-4 px-2 mb-3"
        style={{
          ...typography.h5,
          fontWeight: typography.h2.fontWeight,
          color: colors.text.secondaryDark,
          borderColor: colors.primaryDark,
        }}
      >
        ASSIGN TESTS / DOCUMENTS
      </div>

      {/* ===== Table Wrapper ===== */}
      <div
        className="flex-1 rounded-xl border overflow-x-auto"
        style={{ borderColor: colors.border.default }}
      >
        {/* ===== Table Header (Desktop) ===== */}
        <div
          className="hidden sm:grid border-b"
          style={{
            gridTemplateColumns: `60px 100px 180px 1fr 220px`,
            borderColor: colors.border.light,
          }}
        >
          {/* # column */}
          <div
            className="py-4 flex items-center justify-center"
            style={{
              ...typography.tableHeader,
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

          {/* Attachment Header */}
          <div
            className="py-4 flex items-center justify-center text-left whitespace-nowrap"
            style={{
              ...typography.tableHeader,
              backgroundColor: colors.background.dark,
            }}
          >
            <RxDividerVertical
              size={22}
              className="-ml-40"
              style={{ color: colors.border.default }}
            />
            <span className="ml-1"></span>
          </div>
        </div>

        {/* ===== Table Body ===== */}
        {hasData && (
          <div>
            {assignTestDocs.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="border-b last:border-0 sm:grid sm:grid-cols-[60px_100px_180px_1fr_220px] hover:bg-gray-50 transition-colors"
                style={{ borderColor: colors.border.light }}
              >
                {/* ===== Desktop View ===== */}
                <div className="hidden sm:flex sm:items-center sm:justify-center text-sm">
                  {rowIndex + 1}
                </div>

                {headers.map((header, colIndex) => (
                  <div
                    key={colIndex}
                    className="hidden sm:flex sm:items-center sm:px-4 sm:py-3 whitespace-nowrap text-left"
                    style={typography.tableBody}
                  >
                    {row[header] ?? "-"}
                  </div>
                ))}

                {/* Attachment Button (Desktop) */}
                <div className="hidden sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-3">
                  <button
                    onClick={() => handleViewAttachment(row.ID)}
                    className="flex items-center space-x-2 text-sm px-3 py-1 rounded-md border hover:bg-indigo-50 transition-colors"
                    style={{
                      borderColor: colors.border.default,
                      color: colors.text.primaryDark,
                      backgroundColor: colors.background.activeLight,
                      cursor: "pointer"
                    }}
                  >
                    <FaPaperclip size={14} />
                    <span>View Attachment</span>
                  </button>
                </div>

                {/* ===== Mobile View ===== */}
                <div className="sm:hidden p-3 border-b"
                  style={{
                    borderColor: colors.text.grey,
                  }}
                >
                  <div className="mb-1" style={{ color: colors.text.secondary }}>
                    #{rowIndex + 1} — {row.NAME || "-"}
                  </div>
                  <div className="text-xs" style={{ color: colors.text.grey }}>
                    <p>ID: {row.ID || "-"}</p>
                    <p>Date: {row.DATE || "-"}</p>
                  </div>
                  <div className="mt-2">
                    <button
                      onClick={() => handleViewAttachment(row.ID)}
                      className="flex items-center space-x-1 text-xs px-2 py-1 rounded-md border hover:bg-indigo-50 transition-colors"
                      style={{
                        borderColor: colors.border.default,
                        color: colors.text.primaryDark,
                        backgroundColor: colors.background.activeLight,
                        cursor: "pointer"
                      }}
                    >
                      <FaPaperclip size={12} />
                      <span>View Attachment</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignTestDoc;
