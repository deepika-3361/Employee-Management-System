import React, { useState } from "react";
import API from "../services/api";

function ApplyLeave() {
  const [employeeEmail, setEmployeeEmail] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/leaves",
        {
          employee_email: employeeEmail,
          leave_type: leaveType,
          from_date: fromDate,
          to_date: toDate,
          reason: reason
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Leave Applied Successfully");

      setEmployeeEmail("");
      setLeaveType("");
      setFromDate("");
      setToDate("");
      setReason("");
    } catch (err) {
      console.log(err);
      alert("Failed to apply leave");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Apply Leave</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Employee Email"
          value={employeeEmail}
          onChange={(e) => setEmployeeEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Leave Type"
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Apply Leave
        </button>
      </form>
    </div>
  );
}

export default ApplyLeave;