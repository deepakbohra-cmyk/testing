import Navbar from "../../../layout/Navbar";
import { colors } from "../../../styles/theme";
import Overview from "../../../components/User/AppointmentDetails/Overview";
import AssignTestDoc from "../../../components/User/AppointmentDetails/AssignTestDoc";
import DashedLine from "../../../components/Common/Lines/DashedLine";
import PaymentBreakdown from "../../../components/User/AppointmentDetails/PaymentBreakdown";
import { useParams } from "react-router-dom";

const AppointmentDetails: React.FC = () => {
  const { id } = useParams();

  console.log("Viewing prescription details for ID:", id);

  interface PaymentData {
    id: number;
    invoiceId: string;
    dueDate: string;
    description: string;
    invoiceTotal: string;
     status: 'Confirmed';
  }
  const data = {
    appointmentID: "RQ356356",
    date: "06/06/2025",
    attendingDoctor: "Dr. Chloe Gallagher",
    visitType: "Follow Up",
    appointmentDuration: "45 min",
  };

  const assignTestDocs = [
    { ID: "TS834934", "DATE": "06/06/2025", NAME: "GP Letter" },
    { ID: "TS834935", "DATE": "06/06/2025", NAME: "Transfer Letter" },
    { ID: "TS834936", "DATE": "06/06/2025", NAME: "Creyos Assessment" },
    { ID: "TS834937", "DATE": "06/06/2025", NAME: "General Mental Health Assessment" },
  ];

  const samplePayments: PaymentData[] = [
    {
      id: 1,
      invoiceId: 'RQ356755',
      dueDate: "06/06/2025",
      description: "Appointment Booking (Remaining Payment)",
      invoiceTotal: "€ 125/-",
      status: "Confirmed",
    },
    {
      id: 2,
      invoiceId: 'RO920485',
      dueDate: "06/12/2024",
      description: "Appointment Booking (Token Payment)",
      invoiceTotal: "€ 125/-",
      status: "Confirmed",
    },
    {
      id: 3,
      invoiceId: 'RT202145',
      dueDate: "07/01/2025",
      description: "Lab Test Booking",
      invoiceTotal: "€ 80/-",
      status: "Confirmed",
    },
  ];

  return (
    <>
      <Navbar title="APPOINTMENTS" subtitle="AP824334" />
      <div className="w-full h-full">
        <div
          className="p-4 sm:p-6 h-full flex flex-col"
          style={{ backgroundColor: colors.background.light }}>
          <Overview data={data} />
          <div className="mt-8">
            <DashedLine />
          </div>

          <AssignTestDoc assignTestDocs={assignTestDocs} />
          <PaymentBreakdown payments={samplePayments} />
        </div>
      </div>
    </>
  );
};

export default AppointmentDetails;