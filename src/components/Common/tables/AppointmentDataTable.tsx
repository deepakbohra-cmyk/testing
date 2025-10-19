import { colors, typography } from "../../../styles/theme";
import IllustrationImage from "../../../assets/images/Illustration.svg";
import { RxDividerVertical } from "react-icons/rx";
import { SlCloudUpload } from "react-icons/sl";
import StatusButton from "../buttons/StatusButton";
import { LuEye } from "react-icons/lu";
import { useNavigate } from "react-router-dom";


interface DataTableProps {
  headers: string[];
  data?: any[];
}

export default function AppointmentDataTable({
  headers,
  data = [],
}: DataTableProps) {
  console.log(data)
  const hasData = data.length > 0;
  const navigate = useNavigate();

  const handleViewDetails = (id: string) => {
    navigate(`/user/appointments/details/${id}`);
  };

  const handleUpload = (appointmentId: string) => {
    alert(`Upload document for appointment ID: ${appointmentId}`);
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

                {/* Dynamic Data */}
                {headers.map((header, colIndex) => {
                  const cellValue = row[header];

                  // STATUS column with StatusButton
                  if (header === "STATUS") {
                    return (
                      <div
                        key={colIndex}
                        className="py-3 px-4 flex items-center whitespace-nowrap text-left"
                        style={typography.tableBody}
                      >
                        <StatusButton status={cellValue} />
                      </div>
                    );
                  }

                  // TESTS column with Upload button
                  if (header === "TESTS") {
                    const isDocUploaded = row.isDocUploaded; 
                    
                    return (
                      <div
                        key={colIndex}
                        className="py-3 px-4 flex items-center whitespace-nowrap text-left"
                        style={typography.tableBody}
                      >
                        {isDocUploaded ? (
                          <button
                            onClick={() => handleUpload(row.ID)}
                            className="flex items-center space-x-2 text-sm px-3 py-1 rounded-md border hover:bg-indigo-50 transition-colors"
                            style={{
                              borderColor: colors.border.default,
                              color: colors.text.primaryDark,
                            }}
                          >
                            <LuEye size={14} />
                            <span>View</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpload(row.ID)}
                            className="flex items-center space-x-2 text-sm px-3 py-1 rounded-md border hover:bg-indigo-50 transition-colors"
                            style={{
                              borderColor: colors.border.default,
                              color: colors.text.primaryDark,
                            }}
                          >
                            <SlCloudUpload size={14} />
                            <span>Upload</span>
                          </button>
                        )}
                      </div>
                    );
                  }

                  // Default text cells
                  return (
                    <div
                      key={colIndex}
                      className="py-3 px-4 flex items-center whitespace-nowrap text-left"
                      style={typography.tableBody}
                    >
                      {cellValue ?? "—"}
                    </div>
                  );
                })}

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
    </div >
  );
}