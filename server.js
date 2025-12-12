import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import PageContent from './models/PageContent.js';
import { verifyRecaptcha } from './security/recaptcha.js'; 

// --- CONFIGURATION ---
const app = express();
const PORT = 3001;

// IMPORTANT: Use environment variables for secrets!
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/tech_store_db';
const ADMIN_API_KEY = process.env.ADMIN_KEY || 'SECRET_ADMIN_KEY_123'; 

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// Simple Auth Middleware for Admin Routes
const checkAdmin = (req, res, next) => {
    if (req.headers['x-admin-key'] === ADMIN_API_KEY) {
        next();
    } else {
        res.status(401).send({ message: 'Unauthorized access. Admin key required.' });
    }
};

// --- DATABASE CONNECTION ---
mongoose.connect(MONGO_URI)
    .then(() => console.log('🟢 MongoDB connected successfully.'))
    .catch(err => console.error('🔴 MongoDB connection error:', err));


// --- API ENDPOINTS ---

// 1. PUBLIC: Fetch All Products (30% Functionality)
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ name: 1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch products', error });
    }
});

// 2. PUBLIC: Fetch Page Content (30% Functionality - ALL content in DB)
app.get('/api/content/:pageKey', async (req, res) => {
    try {
        const content = await PageContent.findOne({ pageKey: req.params.pageKey });
        if (!content) {
            return res.status(404).json({ message: 'Content not found for this page.' });
        }
        res.json(content);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch page content', error });
    }
});

// 3. PUBLIC: Contact Form Submission (20% Security)
app.post('/api/contact', async (req, res) => {
    const { name, email, message, recaptchaToken } = req.body;
    
    // Security Feature Check
    const recaptchaPassed = await verifyRecaptcha(recaptchaToken); 
    
    if (!recaptchaPassed) {
        return res.status(400).send({ message: 'reCAPTCHA verification failed. Are you a bot?' });
    }

        console.log(`✅ Contact Form Received from ${name}. Token verified.`); 

    res.status(200).send({ message: 'Thank you! Your message has been received.' });
});


// 4. ADMIN: Update Product
app.put('/api/admin/products/:id', checkAdmin, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id, 
            { ...req.body, updatedAt: Date.now() }, 
            { new: true }
        );
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update product', error });
    }
});


// 5. ADMIN: Update Page Content 
app.put('/api/admin/content/:pageKey', checkAdmin, async (req, res) => {
    try {
        const content = await PageContent.findOneAndUpdate(
            { pageKey: req.params.pageKey }, 
            { ...req.body, lastUpdated: Date.now() }, 
            { new: true, upsert: true } 
        );
        res.json(content);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update content', error });
    }
});


// --- START SERVER ---
app.listen(PORT, () => {
    console.log(`API Server running on http://localhost:${PORT}`);
});