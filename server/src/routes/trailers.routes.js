import express from 'express';

const router = express.Router();

router.get('/trailers', (req, res) => {
    // Placeholder logic for fetching trailers
    const trailers = [
        { id: 1, type: 'Flatbed', length: 48, year: 2019 },
        { id: 2, type: 'Reefer', length: 53, year: 2020 },
        { id: 3, type: 'Dry Van', length: 53, year: 2021 },
    ];
    res.json(trailers);
});

router.get('/trailers/:id', (req, res) => {
    const trailerId = parseInt(req.params.id, 10);
    // Placeholder logic for fetching a single trailer by ID
    const trailer = { id: trailerId, type: 'Flatbed', length: 48, year: 2019 };
    res.json(trailer);
});

router.post('/trailers', (req, res) => {
    const { type, length, year } = req.body;
    // Placeholder logic for creating a new trailer
    const newTrailer = { id: Date.now(), type, length, year };
    res.status(201).json(newTrailer);
});

router.patch('/trailers/:id', (req, res) => {
    const trailerId = parseInt(req.params.id, 10);
    const { type, length, year } = req.body;
    // Placeholder logic for updating a trailer
    const updatedTrailer = { id: trailerId, type, length, year };
    res.json(updatedTrailer);
});

router.delete('/trailers/:id', (req, res) => {
    const trailerId = parseInt(req.params.id, 10);
    // Placeholder logic for deleting a trailer
    res.status(204).send();
});

export default router;
