import React from "react";

export default function AppLayout({ children }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Arial"
    }}>
      <div style={{
        padding: "15px",
        background: "#1e3a8a",
        color: "white",
        fontSize: "20px",
        fontWeight: "bold"
      }}>
        Employee Management System
      </div>

      <div style={{ padding: "20px" }}>
        {children}
      </div>
    </div>
  );
}