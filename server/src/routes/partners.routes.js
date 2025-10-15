import express from 'express';

const router = express.Router();

router.get('/shippers', (req, res) => {
    // Placeholder logic for fetching shippers
    const shippers = [
        { id: 1, name: 'Shipper One' },
        { id: 2, name: 'Shipper Two' },
        { id: 3, name: 'Shipper Three' },
    ];
    res.json(shippers);
});

router.get('/shippers/:id', (req, res) => {
    const shipperId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single shipper by ID
    const shipper = { id: shipperId, name: 'Shipper One' };
    res.json(shipper);
});

router.post('/shippers', (req, res) => {
    const { name } = req.body;
    // Placeholder logic for creating a new shipper
    const newShipper = { id: Date.now(), name };
    res.status(201).json(newShipper);
});

router.patch('/shippers/:id', (req, res) => {
    const shipperId = parseInt(req.params.id, 10);
    const { name } = req.body;
    // Placeholder logic for updating a shipper
    const updatedShipper = { id: shipperId, name };
    res.json(updatedShipper);
});

router.delete('/shippers/:id', (req, res) => {
    const shipperId = parseInt(req.params.id, 10);
    // Placeholder logic for deleting a shipper
    res.status(204).send();
});

router.get('/consignees', (req, res) => {
    // Placeholder logic for fetching consignees
    const consignees = [
        { id: 1, name: 'Consignee One' },
        { id: 2, name: 'Consignee Two' },
        { id: 3, name: 'Consignee Three' },
    ];
    res.json(consignees);
});

router.get('/consignees/:id', (req, res) => {
    const consigneeId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single consignee by ID
    const consignee = { id: consigneeId, name: 'Consignee One' };
    res.json(consignee);
});

router.post('/consignees', (req, res) => {
    const { name } = req.body;
    // Placeholder logic for creating a new consignee
    const newConsignee = { id: Date.now(), name };
    res.status(201).json(newConsignee);
});

router.patch('/consignees/:id', (req, res) => {
    const consigneeId = parseInt(req.params.id, 10);
    const { name } = req.body;
    // Placeholder logic for updating a consignee
    const updatedConsignee = { id: consigneeId, name };
    res.json(updatedConsignee);
});

router.delete('/consignees/:id', (req, res) => {
    const consigneeId = parseInt(req.params.id, 10);
    // Placeholder logic for deleting a consignee
    res.status(204).send();
});

export default router;