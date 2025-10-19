import UserRoutes from "./UserRoutes";
import AdminRoutes from "./AdminRoutes";
import PharmacyRoutes from "./PharmacyRoutes";
import ConsultantRoutes from "./ConsultantRoutes";

export type UserRole = "patient" | "admin" | "pharmacy" | "consult";

export default function AppRoutes() {
  const role = (localStorage.getItem("role") as UserRole) || "patient";

  switch (role) {
    case "patient":
      return <UserRoutes />;
    case "admin":
      return <AdminRoutes />;
    case "pharmacy":
      return <PharmacyRoutes />;
    case "consult":
      return <ConsultantRoutes />;
    default:
      return <UserRoutes />; 
  }
}
