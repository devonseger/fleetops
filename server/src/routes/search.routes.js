import express from 'express';

const router = express.Router();

router.get('/search', (req, res) => {
    const { query } = req.query;
    // Placeholder logic for search functionality
    const searchResults = [
        { id: 1, name: 'Truck A', type: 'truck' },
        { id: 2, name: 'Driver B', type: 'driver' },
        { id: 3, name: 'Invoice C', type: 'invoice' },
    ];
    const filteredResults = searchResults.filter(item => item.name.includes(query));
    res.json(filteredResults);
});

router.get('/search/suggestions', (req, res) => {
    const { query } = req.query;
    // Placeholder logic for search suggestions
    const suggestions = [
        { id: 1, name: 'Truck A', type: 'truck' },
        { id: 2, name: 'Driver B', type: 'driver' },
        { id: 3, name: 'Invoice C', type: 'invoice' },
    ];
    const filteredSuggestions = suggestions.filter(item => item.name.includes(query));
    res.json(filteredSuggestions);
});

export default router;