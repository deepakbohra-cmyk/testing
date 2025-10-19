import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignUp from "../pages/User/Authentication/SignUp";
import Login from "../pages/User/Authentication/Login";
import MainLayout from "../layout/MainLayout";
import ForgotPassword from "../pages/User/Authentication/ForgotPassword";
import ChangePassword from "../pages/User/Authentication/ChangePassword";
import Dashboard from "../pages/User/Dashboard";
import AppointmentList from "../pages/User/Appointment/AppointmentList";
import PrescriptionList from "../pages/User/Prescriptions/PrescriptionsList";
import TestsList from "../pages/User/Tests/TestsList";
import RequestsList from "../pages/User/Requests/RequestsList";
import NewAppointment from "../pages/User/Appointment/NewAppointment";

// Testing Routes
import SignInTest from "../pages/Testing/components/auth/signIn";
import SignUpTest from "../pages/Testing/components/auth/signUp";
import ForgotPasswordTest from "../pages/Testing/components/auth/forgotPassword";
import ResetPasswordTest from "../pages/Testing/components/auth/resetPassword";
import ProtectedRoute from "./ProtectedRoute";
import PrescriptionDetails from "../pages/User/Prescriptions/PrescriptionDetails";
import AppointmentDetails from "../pages/User/Appointment/AppointmentDetails";

export default function UserRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/user/login" element={<Login />} />
        <Route path="/user/register" element={<SignUp />} />
        <Route path="/user/forgot-password" element={<ForgotPassword />} />
        <Route path="/user/reset-password" element={<ChangePassword />} />

        <Route path="/user/appointments/new-appointment" element={
          <ProtectedRoute>
            <NewAppointment />
          </ProtectedRoute>
        } />

        <Route path="/user/appointments/details/:id" element={
          <ProtectedRoute>
            <AppointmentDetails />
          </ProtectedRoute>
        } />

        <Route path="/user/prescriptions/prescription-details/:id" element={
          <ProtectedRoute>
            <PrescriptionDetails />
          </ProtectedRoute>
        } />

        {/* Protected Routes with Layout */}
        <Route element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route path="/" element={<Navigate to="/user/dashboard" />} />
          <Route path="/user/dashboard" element={<Dashboard />} />
          <Route path="/user/appointments" element={<AppointmentList />} />
          <Route path="/user/prescriptions" element={<PrescriptionList />} />
          <Route path="/user/tests" element={<TestsList />} />
          <Route path="/user/requests" element={<RequestsList />} />
        </Route>

        {/* 404 Page */}
        {/* <Route path="*" element={<h1>404 - Page Not Found</h1>} /> */}

        {/* Testing routs */}
        <Route path="/user/login2" element={<SignInTest />} />
        <Route path="/user/register2" element={<SignUpTest />} />
        <Route path="/user/forgot-password2" element={<ForgotPasswordTest />} />
        <Route path="/user/reset-password2" element={<ResetPasswordTest />} />
      </Routes>
    </BrowserRouter >
  );
}
