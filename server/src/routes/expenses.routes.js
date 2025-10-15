import express from "express";

const router = express.Router();

router.get("/expenses", (req, res) => {
  // Placeholder logic for fetching expenses
  const expenses = [
    { id: 1, description: "Fuel", amount: 500.0, date: "2023-10-01" },
    { id: 2, description: "Maintenance", amount: 300.0, date: "2023-10-05" },
    { id: 3, description: "Tolls", amount: 150.0, date: "2023-10-10" },
  ];
  res.json(expenses);
});

router.get("/expenses/:id", (req, res) => {
  const expenseId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching a single expense by ID
  const expense = {
    id: expenseId,
    description: "Fuel",
    amount: 500.0,
    date: "2023-10-01",
  };
  res.json(expense);
});

router.post("/expenses", (req, res) => {
  const { description, amount, date } = req.body;
  // Placeholder logic for creating a new expense
  const newExpense = { id: Date.now(), description, amount, date };
  res.status(201).json(newExpense);
});

router.patch("/expenses/:id", (req, res) => {
  const expenseId = parseInt(req.params.id, 10);
  const { description, amount, date } = req.body;
  // Placeholder logic for updating an expense
  const updatedExpense = { id: expenseId, description, amount, date };
  res.json(updatedExpense);
});

router.delete("/expenses/:id", (req, res) => {
  const expenseId = parseInt(req.params.id, 10);
  // Placeholder logic for deleting an expense
  res.status(204).send();
});

export default router;
