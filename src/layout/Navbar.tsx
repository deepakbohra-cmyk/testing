import { useNavigate } from "react-router-dom";
import { colors, typography } from "../styles/theme";
import { VscBell, VscBellDot } from "react-icons/vsc";
import { RiArrowDropDownLine, RiArrowRightSLine } from "react-icons/ri";
import { AiOutlineLeft } from "react-icons/ai";

interface NavbarProps {
  notifications?: boolean;
  title?: string;
  subtitle?: string;
}

export default function Navbar({ notifications = false, title, subtitle }: NavbarProps) {
  const navigate = useNavigate();

  return (
    <header
      className="min-h-20 flex items-center justify-between sm:px-6 px-3 shadow-md z-10"
      style={{ backgroundColor: colors.background.default }}
    >
      <div className="flex items-center gap-3">
        {
          title && subtitle && (
            <>
              <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center rounded border p-1.5 hover:opacity-80 transition"
                style={{
                  backgroundColor: colors.background.light,
                  borderColor: colors.border.light,
                }}
                aria-label="Go Back"
              >
                <AiOutlineLeft
                  style={{
                    fontSize: 20,
                    color: colors.text.secondaryDark,
                  }}
                />
              </button>

              <div className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                <span style={{ color: colors.text.secondaryLight }}>{title}</span>
                <RiArrowRightSLine style={{ fontSize: 24, color: colors.text.secondaryLight }} />
                <span style={{ color: colors.text.primary, fontWeight: 600 }}>
                  {subtitle}
                </span>
              </div>
            </>
          )
        }
      </div>

      <div className="flex items-center">
        <button
          className="hover:text-[#111827] transition duration-150 mr-4 sm:mr-6"
          style={{ color: colors.secondary }}
        >
          <span className="text-3xl relative">
            {notifications ? <VscBellDot /> : <VscBell />}
          </span>
        </button>

        <div
          className="w-10 h-10 rounded-full cursor-pointer border-2 flex items-center justify-center"
          style={{
            backgroundColor: colors.background.dark,
            borderColor: colors.border.default,
          }}>
          <span className="text-lg font-semibold" style={typography.h5}>
            EC
          </span>
        </div>

        <span className="text-3xl relative ml-0.5">
          <RiArrowDropDownLine />
        </span>
      </div>
    </header>
  );
}