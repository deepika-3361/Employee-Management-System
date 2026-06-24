import React, { useEffect, useState } from "react";
import API from "../services/api";

function EmployeeDashboard() {
  const [employee, setEmployee] = useState({});
  const [leaves, setLeaves] = useState([]);

  const token = localStorage.getItem("token");

  const email = token
    ? JSON.parse(atob(token.split(".")[1])).email
    : "";

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`/employees/email/${email}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEmployee(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    const fetchLeaves = async () => {
      try {
        const res = await API.get("/leaves", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLeaves(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchEmployee();
    fetchLeaves();
  }, [email, token]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <h3>My Profile</h3>

      <p><b>Name:</b> {employee.name}</p>
      <p><b>Email:</b> {employee.email}</p>
      <p><b>Department:</b> {employee.department}</p>
      <p><b>Salary:</b> {employee.salary}</p>

      <hr />

      <h3>My Leaves</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Type</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {leaves.length > 0 ? (
            leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.leave_type}</td>
                <td>{leave.from_date}</td>
                <td>{leave.to_date}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Leave Records Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeDashboard;