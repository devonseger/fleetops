import express from "express";

const router = express.Router();

router.get("/fuel", (req, res) => {
  // Placeholder logic for fetching fuel records
  const fuelRecords = [
    { id: 1, truckId: 1, date: "2023-01-01", gallons: 15 },
    { id: 2, truckId: 2, date: "2023-01-15", gallons: 20 },
    { id: 3, truckId: 1, date: "2023-02-01", gallons: 25 },
  ];
  res.json(fuelRecords);
});

router.post("/fuel", (req, res) => {
  const { truckId, date, gallons } = req.body;
  // Placeholder logic for creating a new fuel record
  const newFuelRecord = { id: Date.now(), truckId, date, gallons };
  res.status(201).json(newFuelRecord);
});

router.get("/fuel/:id", (req, res) => {
  const fuelId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching a single fuel record by ID
  const fuelRecord = {
    id: fuelId,
    truckId: 1,
    date: "2023-01-01",
    gallons: 15,
  };
  res.json(fuelRecord);
});

router.patch("/fuel/:id", (req, res) => {
  const fuelId = parseInt(req.params.id, 10);
  const { truckId, date, gallons } = req.body;
  // Placeholder logic for updating a fuel record
  const updatedFuelRecord = { id: fuelId, truckId, date, gallons };
  res.json(updatedFuelRecord);
});

router.delete("/fuel/:id", (req, res) => {
  const fuelId = parseInt(req.params.id, 10);
  // Placeholder logic for deleting a fuel record
  res.sendStatus(204);
});

export default router;
