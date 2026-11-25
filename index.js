import mongoose from 'mongoose';
import Listing from './models/listings.js';

mongoose.connect('mongodb://localhost:27017/trademecli');

const addListing = async (listing) => {
    await Listing.create(listing);
    console.info('New listing added');
    await mongoose.connection.close();
}

const findListing = async (title) => {
    const search = new RegExp(title, 'i');
    const listing = await Listing.find({ title: search });
    console.info(listing);
    console.info(`${listing.length} matches`);
    await mongoose.connection.close();
}

const updateListing = async (title, updatedFields) => {
    const search = new RegExp(title, 'i');
    const listing = await Listing.findOneAndUpdate({ title: search }, updatedFields, { new: true });
    if (listing) {
        console.info('Listing updated:', listing);
    } else {
        console.info('No listing found with that title.');
    }
    await mongoose.connection.close();
}

const listListings = async () => {
    const listings = await Listing.find();
    console.info(listings);
    console.info(`${listings.length} listings found`);
    await mongoose.connection.close();
}

const removeListing = async (title) => {
    const search = new RegExp(title, 'i');
    const result = await Listing.deleteOne({ title: search });
    if (result.deletedCount > 0) {
        console.info('Listing removed.');
    } else {
        console.info('No listing found with that title.');
    }
    await mongoose.connection.close();
}

export { addListing, findListing, updateListing, listListings, removeListing };