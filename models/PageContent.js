// models/PageContent.js
import mongoose from 'mongoose';

const PageContentSchema = new mongoose.Schema({
    pageKey: { type: String, required: true, unique: true }, // e.g., 'home', 'about'
    title: { type: String, required: true },
    body: { type: String, required: true },
    // Allows us to track when the content was updated by the admin
    lastUpdated: { type: Date, default: Date.now } 
});

export default mongoose.model('PageContent', PageContentSchema);