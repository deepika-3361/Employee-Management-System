const db = require("../config/db");

// =======================
// ADD EMPLOYEE
// =======================
exports.addEmployee = (req, res) => {
  const { name, email, department, salary } = req.body;

  const sql =
    "INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, department, salary], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.status(201).json({
      message: "Employee added successfully",
      employeeId: result.insertId
    });
  });
};

// =======================
// GET ALL EMPLOYEES
// =======================
exports.getEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.json(results);
  });
};

// =======================
// GET EMPLOYEE BY ID
// =======================
exports.getEmployeeById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM employees WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Employee not found"
        });
      }

      res.json(result[0]);
    }
  );
};

// =======================
// GET EMPLOYEE BY EMAIL
// =======================
exports.getEmployeeByEmail = (req, res) => {
  const email = req.params.email;

  db.query(
    "SELECT * FROM employees WHERE email = ?",
    [email],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Employee not found"
        });
      }

      res.json(result[0]);
    }
  );
};

// =======================
// MY PROFILE
// =======================
exports.getMyProfile = (req, res) => {
  const email = req.user.email;

  db.query(
    "SELECT * FROM employees WHERE email = ?",
    [email],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Employee profile not found"
        });
      }

      res.json(result[0]);
    }
  );
};

// =======================
// UPDATE EMPLOYEE
// =======================
exports.updateEmployee = (req, res) => {
  const id = req.params.id;
  const { name, email, department, salary } = req.body;

  const sql =
    "UPDATE employees SET name=?, email=?, department=?, salary=? WHERE id=?";

  db.query(
    sql,
    [name, email, department, salary, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.json({
        message: "Employee updated successfully"
      });
    }
  );
};

// =======================
// DELETE EMPLOYEE
// =======================
exports.deleteEmployee = (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM employees WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.json({
        message: "Employee deleted successfully"
      });
    }
  );
};