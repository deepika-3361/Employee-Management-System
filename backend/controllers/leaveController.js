const db = require("../config/db");

// =======================
// APPLY LEAVE
// =======================
exports.applyLeave = (req, res) => {
  const {
    employee_email,
    leave_type,
    from_date,
    to_date,
    reason
  } = req.body;

  const sql = `
    INSERT INTO leaves
    (employee_email, leave_type, from_date, to_date, reason)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_email,
      leave_type,
      from_date,
      to_date,
      reason
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      res.status(201).json({
        message: "Leave applied successfully"
      });
    }
  );
};

// =======================
// GET ALL LEAVES
// =======================
exports.getLeaves = (req, res) => {
  const user = req.user;

  console.log("USER:", user); // DEBUG

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const role = user.role;
  const email = user.email;

  let sql = "";
  let params = [];

  if (role === "admin" || role === "hr") {
    sql = "SELECT * FROM leaves ORDER BY id DESC";
  } else {
    sql = "SELECT * FROM leaves WHERE employee_email = ? ORDER BY id DESC";
    params = [email];
  }

  db.query(sql, params, (err, results) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.json(results);
  });
};
// =======================
// APPROVE LEAVE
// =======================
exports.approveLeave = (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE leaves SET status='Approved' WHERE id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      res.json({
        message: "Leave approved"
      });
    }
  );
};

// =======================
// REJECT LEAVE
// =======================
exports.rejectLeave = (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE leaves SET status='Rejected' WHERE id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      res.json({
        message: "Leave rejected"
      });
    }
  );
};