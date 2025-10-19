import { colors, typography } from "../../../styles/theme";
import { prescriptions } from "../../../DummyData/Data";
import PrescriptionListDataTable from "../../../components/Common/tables/PrescriptionListDataTable";

export default function PrescriptionList() {
  const headers = [
    "ID",
    "DATE",
    "PRESCRIBED BY",
    "NUMBER OF MEDICINES",
    "PRESCRIPTION DURATION (DAYS)",
  ];

  // const prescriptions: any[] = [];

  return (
    <div className="w-full h-full">
      <div
        className="p-4 sm:p-6 h-full flex flex-col"
        style={{ backgroundColor: colors.background.light }}
      >
        <div className="flex justify-between items-center mb-6 flex-shrink-0">
          <div
            className="border-l-4 px-2"
            style={{
              ...typography.h5,
              fontWeight: typography.h2.fontWeight,
            }}
          >
            Prescriptions ({prescriptions.length})
          </div>
        </div>

        <PrescriptionListDataTable
          headers={headers}
          data={prescriptions}
        />
      </div>
    </div>
  );
}