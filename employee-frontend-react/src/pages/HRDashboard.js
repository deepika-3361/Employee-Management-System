import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function HRDashboard() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  window.location.href = "/";
};

  // ✅ Fetch Employees (stable function)
  const fetchEmployees = useCallback(async () => {
    try {
      const res = await API.get("/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [token]);

  // ✅ useEffect (no warning now)
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>HR Dashboard</h2><button
  onClick={logout}
  style={{
    float: "right",
    background: "red",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  Logout
</button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>

                {/* ✅ EDIT BUTTON */}
                <td>
                  <button
                    onClick={() =>
                      navigate(`/edit-employee/${emp.id}`)
                    }
                    style={{
                      background: "blue",
                      color: "white",
                      padding: "5px 10px",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Employees Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default HRDashboard;