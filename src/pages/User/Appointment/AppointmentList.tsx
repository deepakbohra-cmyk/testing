import { colors, typography } from "../../../styles/theme";
import SubmitButton from "../../../components/Common/buttons/SubmitButton";
import { useNavigate } from "react-router-dom";
import AppointmentDataTable from "../../../components/Common/tables/AppointmentDataTable";
import { useEffect, useState } from "react";
import { appointmentAPI } from "../../../services/appointmentService";

interface Appointment {
  id: number;
  patientId: number;
  consultantId: number;
  date: string;
  timeSlot: string;
  status: string;
  visitType: string;
  reason: string;
  billingId: number;
}

export default function AppointmentList() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const headers = [
    "ID",
    "DATE",
    "ATTENDING DOCTOR",
    "VISIT TYPE",
    "DURATION",
    "STATUS",
    "TESTS",
  ];

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await appointmentAPI.listAppointments();
        setAppointments(response);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleContinue = () => {
    navigate("/user/appointments/new-appointment");
  };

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
            Total Appointments ({appointments.length})
          </div>
          <div className="flex">
            <SubmitButton
              text="+ Add New Appointment"
              onClick={handleContinue}
            />
          </div>
        </div>

        {loading ? (
          <div
            className="flex items-center justify-center"
            style={{ height: "70vh", color: colors.text.secondary }}
          >
            Loading appointments...
          </div>
        ) : (
          <AppointmentDataTable headers={headers} data={appointments} />
        )}
      </div>
    </div>
  );
}
