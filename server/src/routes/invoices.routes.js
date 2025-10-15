import express from 'express';

const router = express.Router();

router.get('/invoices', (req, res) => {
    // Placeholder logic for fetching invoices
    const invoices = [
        { id: 1, loadId: 101, amount: 1500.00, status: 'Paid' },
        { id: 2, loadId: 102, amount: 2500.00, status: 'Pending' },
        { id: 3, loadId: 103, amount: 1800.00, status: 'Overdue' },
    ];
    res.json(invoices);
});

router.get('/invoices/:id', (req, res) => {
    const invoiceId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single invoice by ID
    const invoice = {
        id: invoiceId,
        loadId: 101,
        amount: 1500.00,
        status: 'Paid'
    };
    res.json(invoice);
});

router.post('/invoices', (req, res) => {
    const { loadId, amount, status } = req.body;
    // Placeholder logic for creating a new invoice
    const newInvoice = { id: Date.now(), loadId, amount, status };
    res.status(201).json(newInvoice);
});

router.patch('/invoices/:id', (req, res) => {
    const invoiceId = parseInt(req.params.id, 10);
    const { loadId, amount, status } = req.body;
    // Placeholder logic for updating an invoice
    const updatedInvoice = { id: invoiceId, loadId, amount, status };
    res.json(updatedInvoice);
});

router.post('/invoices/:id/payments', (req, res) => {
    const invoiceId = parseInt(req.params.id, 10);
    const { amount, method } = req.body;
    // Placeholder logic for creating a new payment for an invoice
    const newPayment = { id: Date.now(), invoiceId, amount, method };
    res.status(201).json(newPayment);
});

router.get('/invoices/:id/payments', (req, res) => {
    const invoiceId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching payments for a specific invoice
    const payments = [
        { id: 1, invoiceId, amount: 1500.00, method: 'Credit Card' },
        { id: 2, invoiceId, amount: 2500.00, method: 'PayPal' },
    ];
    res.json(payments);
});

export default router;