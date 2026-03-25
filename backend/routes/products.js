const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const cloudinary = require('cloudinary').v2;

// Cloudinary configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Get all available products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({ status: 'available' }).populate('seller', 'username zalo');
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create product
router.post('/', auth, async (req, res) => {
    const { name, description, priceVan, priceKD, category, gender, element, image } = req.body;
    try {
        let imageUrl = image;
        
        // If it's a base64 image and cloudinary is configured, upload it
        if (image && image.startsWith('data:image') && process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name') {
            const uploadRes = await cloudinary.uploader.upload(image, {
                folder: 'bracshop'
            });
            imageUrl = uploadRes.secure_url;
        }

        const newProduct = new Product({
            name, description, priceVan, priceKD, category, gender, element, image: imageUrl,
            seller: req.user.id
        });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) {
        console.error('Cloudinary/DB Error:', err);
        res.status(500).json({ message: err.message });
    }
});

// My Products (Seller view)
router.get('/my-products', auth, async (req, res) => {
    try {
        const products = await Product.find({ seller: req.user.id }).populate('buyer', 'username zalo');
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Buy product
router.put('/buy/:id', auth, async (req, res) => {
    try {
        const product = await Product.findById(req.id || req.params.id);
        if (!product || product.status !== 'available') 
            return res.status(400).json({ message: 'Product not available' });

        product.status = 'pending';
        product.buyer = req.user.id;
        await product.save();
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seller confirm sale (Remove product)
router.put('/confirm/:id', auth, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product || product.seller.toString() !== req.user.id)
            return res.status(403).json({ message: 'Unauthorized' });

        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product sold and removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seller cancel sale (Back to available)
router.put('/cancel/:id', auth, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product || product.seller.toString() !== req.user.id)
            return res.status(403).json({ message: 'Unauthorized' });

        product.status = 'available';
        product.buyer = null;
        await product.save();
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
