const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

require("./config/db");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const leaveRoutes = require("./routes/leaveRoutes");

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/leaves", leaveRoutes);

console.log("Auth routes loaded");

// TEST ROUTE
app.get("/test", (req, res) => {
  res.send("working");
});

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("Employee Management API Running");
});

// SERVER START
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});