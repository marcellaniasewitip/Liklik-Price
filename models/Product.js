// models/Product.js
import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, default: '/images/default.jpg' },
    // A timestamp to track last update for content management
    updatedAt: { type: Date, default: Date.now } 
});

export default mongoose.model('Product', ProductSchema);