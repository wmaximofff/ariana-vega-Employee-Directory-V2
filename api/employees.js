import express from "express";
import { getEmployees, getEmployee, addEmployee } from "../db/employees.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send(getEmployees());
});

router.get("/random-employee", (req, res) => {
  const employees = getEmployees();
  const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
  res.send(randomEmployee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(id);
  if (employee === undefined) {
    return res.status(404).send("That employee doesn't exist.");
  }
  res.send(employee);
});

router.post("/", (req, res) => {
  const { name } = req.body;
  if (!req.body || !name) {
    return res.status(400).send("Please provide a name for the new employee.");
  }
  const newEmployee = addEmployee(name);
  res.status(201).send(newEmployee);
});

export default router;