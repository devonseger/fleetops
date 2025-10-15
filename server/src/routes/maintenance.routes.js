import express from 'express';

const router = express.Router();

router.get('/maintenance/orders', (req, res) => {
    // Placeholder logic for fetching maintenance orders
    const maintenanceOrders = [
        { id: 1, truckId: 1, service: 'Oil Change', date: '2023-01-10', cost: 100 },
        { id: 2, truckId: 2, service: 'Tire Replacement', date: '2023-02-15', cost: 400 },
        { id: 3, truckId: 1, service: 'Brake Inspection', date: '2023-03-20', cost: 150 },
    ];
    res.json(maintenanceOrders);
});

router.get('/maintenance/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single maintenance order by ID
    const maintenanceOrder = { id: orderId, truckId: 1, service: 'Oil Change', date: '2023-01-10', cost: 100 };
    res.json(maintenanceOrder);
});

router.post('/maintenance/orders', (req, res) => {
    const { truckId, service, date, cost } = req.body;
    // Placeholder logic for creating a new maintenance order
    const newMaintenanceOrder = { id: Date.now(), truckId, service, date, cost };
    res.status(201).json(newMaintenanceOrder);
});

router.patch('/maintenance/orders/:id', (req, res) => {
    const orderId = parseInt(req.params.id, 10);
    const { truckId, service, date, cost } = req.body;
    // Placeholder logic for updating a maintenance order
    const updatedMaintenanceOrder = { id: orderId, truckId, service, date, cost };
    res.json(updatedMaintenanceOrder);
});

router.post('/maintenance/orders/:id/tasks', (req, res) => {
    const orderId = parseInt(req.params.id, 10);
    const { description, completed } = req.body;
    // Placeholder logic for creating a new task for a maintenance order
    const newTask = { id: Date.now(), orderId, description, completed };
    res.status(201).json(newTask);
});

router.patch('/maintenance/orders/:orderId/tasks/:taskId', (req, res) => {
    const orderId = parseInt(req.params.orderId, 10);
    const taskId = parseInt(req.params.taskId, 10);
    const { description, completed } = req.body;
    // Placeholder logic for updating a task for a maintenance order
    const updatedTask = { id: taskId, orderId, description, completed };
    res.json(updatedTask);
});

export default router;