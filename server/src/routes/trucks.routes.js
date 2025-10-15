import express from 'express';

const router = express.Router();

router.get('/trucks', (req, res) => {
  // Placeholder logic for fetching trucks
  const trucks = [
    { id: 1, make: 'Ford', model: 'F-150', year: 2020 },
    { id: 2, make: 'Chevrolet', model: 'Silverado', year: 2021 },
    { id: 3, make: 'Ram', model: '1500', year: 2022 },
  ];
  res.json(trucks);
});

router.get('/trucks/:id', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching a single truck by ID
  const truck = { id: truckId, make: 'Ford', model: 'F-150', year: 2020 };
  res.json(truck);
});

router.post('/trucks', (req, res) => {
  const { make, model, year } = req.body;
  // Placeholder logic for creating a new truck
  const newTruck = { id: Date.now(), make, model, year };
  res.status(201).json(newTruck);
});

router.patch('/trucks/:id', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  const { make, model, year } = req.body;
  // Placeholder logic for updating a truck
  const updatedTruck = { id: truckId, make, model, year };
  res.json(updatedTruck);
});

router.delete('/trucks/:id', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  // Placeholder logic for deleting a truck
  res.status(204).send();
});

router.post('/trucks/:id/odometer', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  const { odometerReading } = req.body;
  // Placeholder logic for updating the odometer reading
  const updatedOdometer = { id: truckId, odometerReading };
  res.json(updatedOdometer);
});

router.get('trucks/:id/fuel', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching fuel records
    const fuelRecords = [
    { id: 1, truckId, date: '2023-01-01', gallons: 15 },
    { id: 2, truckId, date: '2023-01-15', gallons: 20 },
    { id: 3, truckId, date: '2023-02-01', gallons: 25 },
  ];
  res.json(fuelRecords);
});

router.get('trucks/:id/maintenance', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching maintenance records
  const maintenanceRecords = [
    { id: 1, truckId, date: '2023-01-01', description: 'Oil change' },
    { id: 2, truckId, date: '2023-01-15', description: 'Tire rotation' },
    { id: 3, truckId, date: '2023-02-01', description: 'Brake inspection' },
  ];
  res.json(maintenanceRecords);
});

router.get('trucks/:id/documents', (req, res) => {
  const truckId = parseInt(req.params.id, 10);
  // Placeholder logic for fetching documents
  const documents = [
    { id: 1, truckId, type: 'Registration', date: '2023-01-01' },
    { id: 2, truckId, type: 'Insurance', date: '2023-01-15' },
    { id: 3, truckId, type: 'Maintenance', date: '2023-02-01' },
  ];
  res.json(documents);
});

export default router;
