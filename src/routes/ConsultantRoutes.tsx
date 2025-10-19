import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Login from "../pages/Consultant/Login";

export default function ConsultantRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/consultant/login" element={<Login />} />
        {/* <Route path="/consultant/register" element={<SignUp />} /> */}
        {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

        {/* Protected Routes with Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          {/* <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/schedule" element={<SchedulePage />} /> */}
        </Route>

        {/* 404 Page */}
        {/* <Route path="*" element={<h1>404 - Page Not Found</h1>} /> */}
      </Routes>
    </BrowserRouter>
  );
}
