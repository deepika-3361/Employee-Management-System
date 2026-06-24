import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/employees", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete employee?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/employees/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      padding: "20px",
      color: "white"
    }}>

      {/* HEADER */}
      <div style={{
        background: "#1e3a8a",
        padding: "20px",
        borderRadius: "12px",
        fontSize: "24px",
        fontWeight: "bold",
        textAlign: "center",
        boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
      }}>
        🚀 Employee Management System
      </div>

      {/* CARDS */}
      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>

        <div style={{
          flex: 1,
          background: "#ffffff",
          color: "#000",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
        }}>
          <h3>Total Employees</h3>
          <h1 style={{ color: "#1e3a8a" }}>{employees.length}</h1>
        </div>

        <div style={{
          flex: 1,
          background: "#ffffff",
          color: "#000",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
        }}>
          <h3>Departments</h3>
          <h1 style={{ color: "#16a34a" }}>
            {new Set(employees.map(e => e.department)).size}
          </h1>
        </div>

      </div>

      {/* BUTTON */}
      <button
        onClick={() => window.location.href = "/add-employee"}
        style={{
          marginTop: "20px",
          background: "#22c55e",
          color: "white",
          padding: "12px 18px",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        ➕ Add Employee
      </button>

      {/* TABLE */}
      <div style={{
        marginTop: "20px",
        background: "white",
        borderRadius: "12px",
        padding: "20px",
        color: "black",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
      }}>

        <h2 style={{ textAlign: "center" }}>Employee List</h2>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px"
        }}>

          <thead>
            <tr style={{ background: "#1e3a8a", color: "white" }}>
              <th style={{ padding: "10px" }}>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => (
              <tr key={emp.id} style={{ textAlign: "center" }}>
                <td style={{ padding: "10px" }}>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>₹{emp.salary}</td>

                <td>
                  <button
                    onClick={() => window.location.href = `/edit-employee/${emp.id}`}
                    style={{
                      background: "#f59e0b",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      marginRight: "5px",
                      borderRadius: "5px"
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(emp.id)}
                    style={{
                      background: "#ef4444",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "5px"
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Dashboard;