import express from 'express';

const router = express.Router();

router.get('/payments', (req, res) => {
    // Placeholder logic for fetching payments
    const payments = [
        { id: 1, invoiceId: 101, amount: 1500.00, method: 'Credit Card' },
        { id: 2, invoiceId: 102, amount: 2500.00, method: 'PayPal' },
        { id: 3, invoiceId: 103, amount: 1800.00, method: 'Bank Transfer' },
    ];
    res.json(payments);
});

router.get('/payments/:id', (req, res) => {
    const paymentId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single payment by ID
    const payment = {
        id: paymentId,
        invoiceId: 101,
        amount: 1500.00,
        method: 'Credit Card'
    };
    res.json(payment);
});

router.post('/payments', (req, res) => {
    const { invoiceId, amount, method } = req.body;
    // Placeholder logic for creating a new payment
    const newPayment = { id: Date.now(), invoiceId, amount, method };
    res.status(201).json(newPayment);
});

router.patch('/payments/:id', (req, res) => {
    const paymentId = parseInt(req.params.id, 10);
    const { invoiceId, amount, method } = req.body;
    // Placeholder logic for updating a payment
    const updatedPayment = { id: paymentId, invoiceId, amount, method };
    res.json(updatedPayment);
});

export default router;