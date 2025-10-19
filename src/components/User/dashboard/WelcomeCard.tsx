import { FaPlus } from "react-icons/fa";
import { colors, typography } from "../../../styles/theme";
import Heartbeat from "../../../assets/images/Heartbeat.svg";

export default function WelcomeCard() {
  return (
    <div
      className="p-4 sm:p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center md:items-stretch overflow-hidden border"
      style={{ background: colors.background.activeLight, borderColor: colors.border.default }}
    >

      {/* Text Content */}
      <div className="flex flex-col justify-center max-w-full md:max-w-sm order-2 md:order-1 text-center md:text-left pt-6 md:pt-0">
        <div className="text-sm mb-2 font-bold" style={typography.body1}>
          Welcome Ethan Caldwell!!
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 leading-tight" style={{ color: colors.text.secondaryDark }}>
          Horem ipsum dolor sit amet consectetur
        </h1>
        <button
          className="flex items-center justify-center px-4 py-2 rounded font-medium w-fit mx-auto md:mx-0 transition duration-200 hover:opacity-90 shadow"
          style={{ backgroundColor: colors.background.default, color: colors.primary }}
        >
          <FaPlus className="w-3 h-3 mr-2" />
          Book An Appointment
        </button>
      </div>

      {/* Graphic Container */}
      <div
        className="w-full h-auto max-w-[200px] md:w-60 md:h-40 relative flex-shrink-0 order-1 md:order-2 
                   flex items-center justify-center"
      >
        <img
          src={Heartbeat}
          alt="Heartbeat graphic"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}