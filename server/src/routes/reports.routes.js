import express from 'express';

const router = express.Router();

router.get('/reports/fleet', (req, res) => {
    // Placeholder logic for fetching fleet report
    const fleetReport = {
        totalVehicles: 50,
        activeVehicles: 45,
        inactiveVehicles: 5,
        maintenanceDue: 10,
    };
    res.json(fleetReport);
});

router.get('/reports/truck/:id', (req, res) => {
    const truckId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single truck report by ID
    const truckReport = {
        id: truckId,
        totalLoads: 100,
        completedLoads: 90,
        pendingLoads: 10,
    };
    res.json(truckReport);
});

router.get('/reports/driver/:id', (req, res) => {
    const driverId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single driver report by ID
    const driverReport = {
        id: driverId,
        totalDeliveries: 200,
        completedDeliveries: 180,
        pendingDeliveries: 20,
    };
    res.json(driverReport);
});

router.get('/reports/finance/monthly', (req, res) => {
    // Placeholder logic for fetching monthly financial report
    const monthlyReport = {
        totalIncome: 10000,
        totalExpenses: 8000,
        netProfit: 2000,
    };
    res.json(monthlyReport);
});

router.get('/reports/aging', (req, res) => {
    // Placeholder logic for fetching aging report
    const agingReport = [
        { invoiceId: 1, customer: 'Customer A', amount: 1000, dueDate: '2023-09-01', status: 'Overdue' },
        { invoiceId: 2, customer: 'Customer B', amount: 1500, dueDate: '2023-09-05', status: 'Due Soon' },
        { invoiceId: 3, customer: 'Customer C', amount: 2000, dueDate: '2023-09-10', status: 'Paid' },
    ];
    res.json(agingReport);
});

export default router;
