import Admin from "@/admin-dashboard/pages/Admin";
import type { AppDispatch } from "@/app/store";
import { getAllTasksThunk } from "@/features/tasks/thunks/getAllTasksThunk";
import AdminRoute from "@/guards/AdminRoute";
import { LoginGuard, VerifyGuard } from "@/guards/AuthGuards";
import ProtectedRoute from "@/guards/ProtectedRoute";
import { useAuthInit } from "@/hooks/useAuthInit";
import AdminLayout from "@/layouts/AdminLayout";
import Layout from "@/layouts/Layout";
import About from "@/pages/About";
import CheckEmail from "@/pages/auth/CheckEmail";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import Login from "@/pages/auth/Login";
import ResetPassword from "@/pages/auth/ResetPassword";
import SignUp from "@/pages/auth/SignUp";
import VerifyAccount from "@/pages/auth/VerifyAccount";
import ContactUs from "@/pages/ContactUs";
import Home from "@/pages/Home";
import NotFound from "@/pages/profile/NotFound";
import Profile from "@/pages/profile/Profile";
import VerifyUpdatedEmail from "@/pages/profile/VerifyUpdatedEmail";
import Tasks from "@/pages/Tasks";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useAuthInit();

  useEffect(() => {
    dispatch(getAllTasksThunk());
  }, [dispatch]);

  return (
    <>
      <ToastContainer position="top-right" autoClose={5000} theme="dark" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sign-up" element={<SignUp />} />
          <Route
            path="verify-account"
            element={
              <VerifyGuard>
                <VerifyAccount />{" "}
              </VerifyGuard>
            }
          />
          <Route
            path="login"
            element={
              <LoginGuard>
                <Login />
              </LoginGuard>
            }
          />
          <Route element={<ProtectedRoute />}>
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="about" element={<About />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="profile" element={<Profile />} />
            <Route
              path="profile/verify-updated-email"
              element={<VerifyUpdatedEmail />}
            />
            <Route element={<AdminRoute />}>
              <Route path="admin/" element={<AdminLayout />}>
                <Route index element={<Admin />} />
                <Route path="tasks" element={""} />
              </Route>
            </Route>
          </Route>
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password/:token" element={<ResetPassword />} />
          <Route path="check-email" element={<CheckEmail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
