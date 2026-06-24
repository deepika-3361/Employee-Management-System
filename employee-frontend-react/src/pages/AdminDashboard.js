import React from "react";
import Dashboard from "./Dashboard";

function AdminDashboard() {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <div>
      
      <div style={{ padding: "20px" }}>
        <h2>Admin Dashboard</h2>

        <button onClick={logout}>Logout</button>

        <br />
        <br />
      </div>

      <Dashboard />
    </div>
  );
}

export default AdminDashboard;