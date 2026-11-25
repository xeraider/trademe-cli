import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    start_price: {
        type: Number,
        required: true
    },
    reserve_price: {
        type: Number,
        required: true
    }
});

export default mongoose.model('Listing', listingSchema);