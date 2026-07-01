import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import HRDashboard from "./pages/HRDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import ApplyLeave from "./pages/ApplyLeave";

import AppLayout from "./layout/AppLayout";

// =======================
// Protected Route
// =======================
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AppLayout>
                <AdminDashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* HR DASHBOARD */}
        <Route
          path="/hr"
          element={
            <PrivateRoute>
              <AppLayout>
                <HRDashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* EMPLOYEE DASHBOARD */}
        <Route
          path="/employee"
          element={
            <PrivateRoute>
              <AppLayout>
                <EmployeeDashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* EMPLOYEE LIST */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* ADD EMPLOYEE */}
        <Route
          path="/add-employee"
          element={
            <PrivateRoute>
              <AppLayout>
                <AddEmployee />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* EDIT EMPLOYEE */}
        <Route
          path="/edit-employee/:id"
          element={
            <PrivateRoute>
              <AppLayout>
                <EditEmployee />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* APPLY LEAVE */}
        <Route
          path="/apply-leave"
          element={
            <PrivateRoute>
              <AppLayout>
                <ApplyLeave />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* INVALID ROUTES */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;