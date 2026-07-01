import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
  });

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`/employees/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEmployee(res.data);
      } catch (err) {
        console.log(err);
        alert("Failed to fetch employee details");
      }
    };

    fetchEmployee();
  }, [id, token]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/employees/${id}`, employee, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Employee updated successfully");

      // Redirect to Admin Dashboard
      navigate("/admin");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Employee</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Name</label>
        <br />
        <input
          type="text"
          name="name"
          value={employee.name}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Email</label>
        <br />
        <input
          type="email"
          name="email"
          value={employee.email}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Department</label>
        <br />
        <input
          type="text"
          name="department"
          value={employee.department}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Salary</label>
        <br />
        <input
          type="number"
          name="salary"
          value={employee.salary}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px" }}
        />
      </div>

      <button
        onClick={handleUpdate}
        style={{
          backgroundColor: "#007bff",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Update Employee
      </button>
    </div>
  );
}

export default EditEmployee;