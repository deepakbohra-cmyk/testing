import { useEffect, useState } from "react";
import ContactDetails from "../../components/User/dashboard/ContactDetails";
import RightPanel from "../../components/User/dashboard/RightPanel";
import TreatmentsPanel from "../../components/User/dashboard/TreatmentsPanel";
import WelcomeCard from "../../components/User/dashboard/WelcomeCard";

type Appointment = {
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  date: string;
  time: string;
  location: string;
  doctor: string;
  purpose: string;
};

export default function Dashboard() {
  const [appointment, setAppointment] = useState<Appointment[]>([]);

useEffect(() => {
  setAppointment([
    {
      status: "Pending",
      date: "12th Aug, 2025",
      time: "10:00 - 11:00 AM",
      location: "Zoom Call",
      doctor: "Dr. Emily Carter",
      purpose: "Follow-up consultation on therapy progress.",
    },
  ]);
}, []);

  return (
    <div className="p-4 sm:p-6 w-full h-full">
      <div className="grid grid-cols-12 gap-4 sm:gap-6 h-full">
        <div className="col-span-12 lg:col-span-8 flex flex-col space-y-4 sm:space-y-6 h-full">
          <WelcomeCard />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 flex-1">
            <TreatmentsPanel />
            <ContactDetails />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-col space-y-4 sm:space-y-6 h-full">
          <RightPanel appointment={appointment} />
        </div>
      </div>
    </div>
  );
}