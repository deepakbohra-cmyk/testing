import { Link, useLocation } from "react-router-dom";
import { colors, typography } from "../styles/theme";
import { MdOutlineHome, MdOutlineHelpOutline, MdMenu, MdClose } from "react-icons/md";
import { LuCalendarClock } from "react-icons/lu";
import { RiCapsuleLine } from "react-icons/ri";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaListCheck } from "react-icons/fa6";
import { GoShieldCheck } from "react-icons/go";
import { useState } from "react"; // 1. Import useState

const mainNavItems = [
  { name: "Home", to: "/user/dashboard", icon: MdOutlineHome },
  { name: "Appointments", to: "/user/appointments", icon: LuCalendarClock },
  { name: "Prescriptions", to: "/user/prescriptions", icon: RiCapsuleLine },
  { name: "Tests", to: "/user/tests", icon: IoDocumentTextOutline },
  { name: "Requests", to: "/user/requests", icon: FaListCheck },
];

const bottomNavItems = [
  { name: "Legal", to: "#", icon: GoShieldCheck },
  { name: "Help", to: "#", icon: MdOutlineHelpOutline },
];

const NavLinkItem = ({ item, onClick }: { item: typeof mainNavItems[0]; onClick?: () => void; }) => {
  const location = useLocation();
  const isActive = location.pathname === item.to;
  const Icon = item.icon;

  let classes = "flex flex-col items-center py-3 rounded-xl transition duration-150 w-full";

  const style = isActive
    ? {
      backgroundColor: colors.background.activeLight,
      color: colors.primaryDark
    }
    : {
      color: colors.secondaryLight
    };

  return (
    <Link
      to={item.to}
      onClick={onClick}
      className={classes + (isActive ? "" : " hover:bg-gray-100")}
      style={style}
    >
      <Icon className="w-7 h-7 mb-1" />
      <span style={typography.h6}>
        {item.name}
      </span>
    </Link>
  );
};


export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button
        onClick={toggleSidebar}
        className={`fixed top-4 z-50 p-2 rounded-lg md:hidden shadow-lg transition-all duration-300 ease-in-out ${isOpen ? "left-[130px]" : "left-4"}`}
        style={{ backgroundColor: colors.background.default, color: colors.primaryDark }}
      >
        {isOpen ? <MdClose className="w-6 h-6" /> : <MdMenu className="w-6 h-6" />}
      </button>

      <div className={`fixed top-0 left-0 w-[120px] h-full shadow-md p-4 z-40 flex flex-col justify-between
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:flex`}
        style={{ backgroundColor: colors.background.default }}>
        <div>
          <div className="flex justify-center pt-2 pb-8">
            <img
              src="/logo.svg"
              alt="Neuromed Logo"
              className="h-8 w-auto"
            />
          </div>

          <nav className="space-y-3 mt-8">
            {mainNavItems.map((item) => (
              <NavLinkItem key={item.name} item={item} onClick={closeSidebar} />
            ))}
          </nav>
        </div>

        <nav className="space-y-1 pb-4">
          {bottomNavItems.map((item) => (
            <NavLinkItem key={item.name} item={item} onClick={closeSidebar} />
          ))}
        </nav>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
