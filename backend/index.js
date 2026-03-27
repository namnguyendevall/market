require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();

// CORS configuration - MUST be at the top
app.use(cors({
    origin: true, // Reflects the request origin, allowing any origin to access
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '50mb' }));

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = 'mongodb+srv://brother:b3FgYFjlTrNr66Ia@cluster0.l2zktuv.mongodb.net/bracshop?retryWrites=true&w=majority&appName=Cluster0';

if (!MONGO_URI) {
    console.error('❌ MONGO_URI is not defined in environment variables!');
}

let isConnected = false;
const connectDB = async () => {
    if (isConnected) return;
    try {
        await mongoose.connect(MONGO_URI);
        isConnected = true;
        console.log(`✅ Connected to MongoDB (${MONGO_URI.includes('cluster') ? 'Atlas' : 'Local'})`);
    } catch (err) {
        console.error('❌ MongoDB connection error:', err);
    }
};

// Initial connection
connectDB();

// Server Start (Always if not on Vercel)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;
