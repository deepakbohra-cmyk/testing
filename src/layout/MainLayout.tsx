import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { colors } from "../styles/theme";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout() {
  const [notifications, setNotifications] = useState(false);

  useEffect(() => {
    // API Call
    setNotifications(false);
  }, []);

  return (
    <div
      className="flex h-screen relative"
      style={{
        backgroundColor: colors.background.default,
        backgroundImage: 'url(/background.png)',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="absolute inset-0 opacity-60 z-0"
        style={{ backgroundColor: colors.background.light }}
      ></div>

      <Sidebar />
      <div className="flex flex-col flex-1 relative z-10">
        <Navbar notifications={notifications} />
        <main className="flex-1">
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </div>
  );
}
