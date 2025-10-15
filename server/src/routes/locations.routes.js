import express from 'express';

const router = express.Router();

router.get('/locations', (req, res) => {
    // Placeholder logic for fetching locations
    const locations = [
        { id: 1, name: 'New York, NY' },
        { id: 2, name: 'Los Angeles, CA' },
        { id: 3, name: 'Chicago, IL' },
    ];
    res.json(locations);
});

router.get('/locations/:id', (req, res) => {
    const locationId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single location by ID
    const location = { id: locationId, name: 'New York, NY' };
    res.json(location);
});

router.post('/locations', (req, res) => {
    const { name } = req.body;
    // Placeholder logic for creating a new location
    const newLocation = { id: Date.now(), name };
    res.status(201).json(newLocation);
});

router.patch('/locations/:id', (req, res) => {
    const locationId = parseInt(req.params.id, 10);
    const { name } = req.body;
    // Placeholder logic for updating a location
    const updatedLocation = { id: locationId, name };
    res.json(updatedLocation);
});

router.delete('/locations/:id', (req, res) => {
    const locationId = parseInt(req.params.id, 10);
    // Placeholder logic for deleting a location
    res.status(204).send();
});

export default router;