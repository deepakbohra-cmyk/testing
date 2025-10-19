import { FaPlus, FaEye } from "react-icons/fa";
import { colors, typography } from "../../../styles/theme";
import { consultants } from "../../../DummyData/Data";
import { FaVideo } from "react-icons/fa6";
import StatusButton from "../../Common/buttons/StatusButton";
import { FiPlus } from "react-icons/fi";
import { CiCalendar } from "react-icons/ci";

type Consultant = {
  name: string;
  role: string;
  experience: string;
  avatar: string;
};

type Appointment = {
  status: "Confirmed" | "Pending" | "Cancelled";
  date: string;
  time: string;
  location: string;
  doctor: string;
  purpose: string;
};

const TopContactDetails = ({ consultant }: { consultant: Consultant }) => (
  <div className="flex justify-between items-center py-2">
    <div className="flex items-center">
      <div
        className="w-12 h-12 rounded-xl mr-3 flex-shrink-0"
        style={{
          backgroundImage: `url(${consultant.avatar})`,
          backgroundSize: 'cover',
          backgroundColor: colors.background.dark
        }}
      />
      <div>
        <div
          className="text-left"
          style={{ ...typography.body1, color: colors.text.secondaryDark, fontWeight: 700 }}
        >
          {consultant.name}
        </div>
        <p className="text-xs" style={typography.body2}>
          {consultant.role} <span className="mx-1">|</span> {consultant.experience}
        </p>
      </div>
    </div>
    <div className="rounded-full p-2" style={{ backgroundColor: colors.background.default, border: `1px solid ${colors.border.light}` }}>
      <FaEye className="w-4 h-4" style={typography.body1} />
    </div>
  </div>
);

const AppointmentOverview = ({ appointment }: { appointment: Appointment[] }) => {
  const hasAppointment = appointment && appointment.length > 0;
  const latest = hasAppointment ? appointment[0] : null;

  return (
    <div className="py-6">
      <div
        className="border-b"
        style={{ borderBottom: `1px solid ${colors.border.light}` }}
      >
        <h2 className="text-left ml-4 mb-2" style={typography.body1}>
          APPOINTMENT OVERVIEW
        </h2>
      </div>

      {!hasAppointment ? (
        <div
          className="flex flex-col items-center justify-center p-8 text-center rounded-xl"
          style={{ backgroundColor: colors.background.default }}
        >
          <h3
            className="text-base mb-1"
            style={{
              color: colors.text.secondaryDark,
              fontWeight: typography.body1.fontWeight,
            }}
          >
            No Appointments Found
          </h3>
          <p className="text-xs mb-6" style={typography.body2}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <button
            className="flex items-center justify-center px-4 py-2 rounded-lg font-medium w-fit transition duration-200 hover:opacity-90"
            style={{
              backgroundColor: colors.background.activeLight,
              borderColor: colors.border.default,
              color: colors.primary,
            }}
          >
            <FaPlus className="w-3 h-3 mr-2" />
            Book An Appointment
          </button>
        </div>
      ) : (
        <div className="flex p-4">
          <div
            className="rounded-2xl w-2"
            style={{ backgroundColor: colors.primaryLight }}
          ></div>
          <div
            className="flex flex-col p-4 rounded-xl space-y-2 flex-grow"
            style={{ backgroundColor: colors.background.default }}
          >
            <div className="flex justify-start items-center mb-1">
              <h3
                className="text-base font-semibold mr-2"
                style={{ color: colors.text.secondaryDark }}
              >
                New Appointment
              </h3>
              <StatusButton status={appointment[0].status} />
            </div>

            <p className="text-sm text-left" style={{ color: colors.text.grey }}>
              {latest?.date} | {latest?.time} <span> | </span> {latest?.location}
            </p>

            <p
              className="text-sm text-left"
              style={{ ...typography.body2, color: colors.text.grey }}
            >
              Attending Doctor:{" "}
              <span className="font-medium" style={{ color: colors.text.grey }}>
                {latest?.doctor}
              </span>
            </p>

            <p
              className="text-sm text-left"
              style={{ ...typography.body2, color: colors.text.grey }}
            >
              Purpose of Visit: {latest?.purpose}
            </p>

            {latest?.status === "Confirmed" && (
              <button
                className="flex items-center justify-center px-4 py-2 mt-4 rounded-lg font-medium w-full transition duration-200 border"
                style={{
                  backgroundColor: colors.background.light,
                  color: colors.primaryDark,
                  borderColor: colors.border.default,
                }}
              >
                <FaVideo className="w-4 h-4 mr-2" />
                Join Zoom Call
              </button>
            )}

            {latest?.status === "Pending" && (
              <>
                <div className="flex justify-between space-x-2 mt-4">
                  <button
                    className="flex items-center justify-center border transition duration-200 hover:opacity-90 flex-1 rounded-xl"
                    style={{
                      padding: '8px 12px',
                      fontWeight: 500,
                      backgroundColor: colors.background.light,
                      color: colors.text.primary,
                      borderColor: colors.border.default,
                    }}
                  >
                    <CiCalendar className="w-4 h-4 mr-2" />
                    Reschedule
                  </button>

                  <button
                    className="flex items-center justify-center transition duration-200 hover:opacity-90 flex-1 rounded-xl"
                    style={{
                      padding: '8px 12px',
                      fontWeight: 500,

                      backgroundColor: colors.primaryLight,
                      color: colors.primaryDark,
                    }}
                  >
                    <FiPlus className="w-4 h-4 mr-2" />
                    Upload Documents
                  </button>
                </div>
                <p
                  className="text-xs pt-2 text-left"
                  style={{ color: colors.error, fontWeight: 500 }}
                >
                  *Please add all the necessary documents prior the appointment.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function RightPanel({ appointment }: { appointment: Appointment[] }) {
  return (
    <div className="flex flex-col space-y-4 flex-1">
      <div
        className="py-6 rounded-2xl shadow-sm flex-1"
        style={{
          border: `1px solid ${colors.border.light}`,
          backgroundColor: colors.background.default,
        }}
      >
        <div
          className="border-b"
          style={{ borderBottom: `1px solid ${colors.border.light}` }}
        >
          <h2 className="text-left ml-4 mb-2" style={typography.body1}>
            TOP CONSULTANT
          </h2>
        </div>
        <div className="space-y-1 px-4 pt-2">
          {consultants.map((c, index) => (
            <TopContactDetails key={index} consultant={c} />
          ))}
        </div>
      </div>

      <div
        className="rounded-2xl shadow-sm flex-none"
        style={{ border: `1px solid ${colors.border.default}`, backgroundColor: colors.background.default }}
      >
        <AppointmentOverview appointment={appointment} />
      </div>
    </div>
  );
}
