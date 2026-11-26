import express from 'express';
import mongoose from 'mongoose';
import Listing from './models/listings.js';

const app = express();
const PORT = 3001;

app.use(express.json());

await mongoose.connect('mongodb://localhost:27017/trademecli');

app.get('/api/listings/search', async (req, res) => {
    const keyword = req.query.keyword;

    if (typeof keyword !== 'string' || !keyword.trim()) {
        return res.status(400).json({
            error: 'Please provide a search keyword'
        });
    }

    const search = keyword.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    try {
        const listings = await Listing.find({ title: { $regex: search, $options: 'i' } }, null);

        res.json(listings);

    } catch (error) {
        res.status(500).json({
            error: 'Failed to retrieve listings'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});