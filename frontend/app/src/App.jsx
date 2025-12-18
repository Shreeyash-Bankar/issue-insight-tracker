import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ReporterDashboard from "./pages/reporter/ReporterDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminCreateIssue from "./pages/admin/AdminCreateIssue";
import AdminIssues from "./pages/admin/AdminIssues";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<Signup />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route
        path="/reporter"
        element={
          <ProtectedRoute role="reporter">
            <ReporterDashboard />
          </ProtectedRoute>
        }
      ></Route>

      <Route
        path="/maintainer"
        element={
          <ProtectedRoute role="maintainer">
            <ManagerDashboard />
          </ProtectedRoute>
        }
      ></Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />}></Route>
        <Route path="create-issue" element={<AdminCreateIssue />}></Route>
        <Route path="issues" element={<AdminIssues />} />
      </Route>
    </Routes>
  );
}

export default App;
