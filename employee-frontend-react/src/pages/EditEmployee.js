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
    salary: ""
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
      navigate("/hr");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Employee</h2>

      <input
        name="name"
        value={employee.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <br /><br />

      <input
        name="email"
        value={employee.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <br /><br />

      <input
        name="department"
        value={employee.department}
        onChange={handleChange}
        placeholder="Department"
      />
      <br /><br />

      <input
        name="salary"
        value={employee.salary}
        onChange={handleChange}
        placeholder="Salary"
      />
      <br /><br />

      <button
        onClick={handleUpdate}
        style={{
          background: "green",
          color: "white",
          padding: "8px 12px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Update Employee
      </button>
    </div>
  );
}

export default EditEmployee;