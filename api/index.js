const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(express.json());

// Memory cache for products to bypass file system latency on Vercel read-only environments
let productsCache = null;

function loadProducts() {
    if (productsCache) return productsCache;
    const dataPath = path.join(__dirname, 'data', 'products.json');
    if (fs.existsSync(dataPath)) {
        productsCache = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        return productsCache;
    }
    return [];
}

app.get('/api/products', (req, res) => {
    const products = loadProducts();
    res.json({ products });
});

app.get('/api/gold-rates', (req, res) => {
    // Return sample rates or fetch from real source
    res.json({
        "24KT": { price: 14471 },
        "22KT": { price: 13265 },
        "18KT": { price: 10853 },
        "14KT": { price: 8441 }
    });
});

module.exports = app;
