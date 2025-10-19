import { colors, typography } from "../../../styles/theme";
import IllustrationImage from "../../../assets/images/Illustration.svg";
import { RxDividerVertical } from "react-icons/rx";
import { LuEye } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

interface DataTableProps {
  headers: string[];
  data?: any[];
}

export default function PrescriptionListDataTable({
  headers,
  data = [],
}: DataTableProps) {
  const hasData = data.length > 0;
  const navigate = useNavigate();

  const handleViewDetails = (id: string) => {
    navigate(`/user/prescriptions/prescription-details/${id}`);
  };

  return (
    <div className="w-screen sm:w-full">
      <div
        className="flex-1 rounded-xl overflow-x-auto"
        style={{
          backgroundColor: colors.background.default,
          border: `1px solid ${colors.border.light}`,
        }}
      >
        {/* ==== Header ==== */}
        <div
          className="grid border-b"
          style={{
            gridTemplateColumns: `60px repeat(${headers.length}, minmax(150px, 1fr)) 120px`,
            borderColor: colors.border.light,
          }}
        >
          {/* # column */}
          <div
            className="py-4 flex items-center justify-center"
            style={{ ...typography.body1, color: colors.text.grey, backgroundColor: colors.background.dark }}
          >
            #
          </div>

          {/* Dynamic headers */}
          {headers.map((header, index) => (
            <div
              key={index}
              className="py-4 flex items-center text-left whitespace-nowrap"
              style={{ ...typography.body1, color: colors.text.grey, backgroundColor: colors.background.dark }}
            >
              <RxDividerVertical size={22} className="-ml-2" style={{ color: colors.border.default }} />
              <span className="ml-1">{header}</span>
            </div>
          ))}

          {/* ACTIONS column */}
          <div
            className="py-4 flex items-center text-left whitespace-nowrap"
            style={{ ...typography.tableHeader, backgroundColor: colors.background.dark }}
          >
            <RxDividerVertical size={22} className="-ml-2" style={{ color: colors.border.default }} />
            {/* <span className="ml-1">ACTIONS</span> */}
          </div>
        </div>


        {/* ==== Body ==== */}
        {hasData ? (
          <div>
            {data.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid border-b last:border-0"
                style={{
                  gridTemplateColumns: `60px repeat(${headers.length}, minmax(150px, 1fr)) 120px`,
                  borderColor: colors.border.light,
                }}
              >
                {/* # column */}
                <div className="py-3 flex items-center justify-center text-gray-700 text-sm">
                  {rowIndex + 1}
                </div>

                {/* Dynamic data cells (NORMAL TEXT) */}
                {headers.map((header, colIndex) => (
                  <div
                    key={colIndex}
                    className="py-3 px-4 flex items-center whitespace-nowrap text-left"
                    style={typography.tableBody}
                  >
                    {row[header] ?? "-"}
                  </div>
                ))}

                {/* ACTION buttons */}
                <div className="py-3 px-4 flex items-center justify-center space-x-3">
                  <div className="rounded-full p-1 border items-center cursor-pointer" style={{ borderColor: colors.border.default, color: colors.text.secondaryDark }} onClick={() => handleViewDetails(row.ID)}>
                    <LuEye />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // ==== Empty State ====
          <div
            className="flex flex-col items-center justify-center py-16 space-y-3 text-center"
            style={{ height: "75vh" }}
          >
            <img src={IllustrationImage} alt="No Data" />
            <div
              style={{
                ...typography.h4,
                color: colors.text.secondaryDark,
              }}
            >
              No Data Found
            </div>
            <p style={{ ...typography.body1, color: colors.text.grey }}>
              There is no data to show you right now.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}