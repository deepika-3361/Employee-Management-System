import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import HRDashboard from "./pages/HRDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EditEmployee from "./pages/EditEmployee";

import AppLayout from "./layout/AppLayout";

function App() {
  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* HR */}
        <Route
          path="/hr"
          element={
            <AppLayout>
              <HRDashboard />
            </AppLayout>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          }
        />

        {/* EMPLOYEE */}
        <Route
          path="/employee"
          element={
            <AppLayout>
              <EmployeeDashboard />
            </AppLayout>
          }
        />

        {/* ✅ EDIT EMPLOYEE (FIX) */}
        <Route
          path="/edit-employee/:id"
          element={
            <AppLayout>
              <EditEmployee />
            </AppLayout>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;