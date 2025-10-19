import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
// import LoginPage from "../pages/LoginPage"
// import SignInPage from "../pages/User/SignUp";

export default function AdminRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        {/* <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin/register" element={<SignInPage />} /> */}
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
