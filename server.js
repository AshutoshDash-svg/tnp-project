const http = require('http');
const url = require('url');

const PORT = 3000;

// Sample Backend Product Database
const products = [
    {
        id: 1,
        name: "Wireless ANC Headphones",
        price: 2999,
        originalPrice: 4999,
        category: "electronics",
        brand: "SoundPulse",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        description: "Immersive noise canceling wireless headphones with up to 30 hours battery life."
    },
    {
        id: 2,
        name: "RGB Ergonomic Gaming Mouse",
        price: 1499,
        originalPrice: 2499,
        category: "electronics",
        brand: "HyperGamer",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80",
        description: "High precision 12,000 DPI optical sensor gaming mouse with RGB lighting."
    },
    {
        id: 3,
        name: "Fitness Tracker Smart Watch",
        price: 4999,
        originalPrice: 7999,
        category: "electronics",
        brand: "FitTech",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        description: "AMOLED full touch display smart watch with heart rate & SPO2 tracking."
    },
    {
        id: 4,
        name: "Portable Bluetooth Speaker",
        price: 1999,
        originalPrice: 3499,
        category: "electronics",
        brand: "AudioBoom",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
        description: "Waterproof IPX7 portable speaker delivering 360-degree sound."
    },
    {
        id: 5,
        name: "Premium Cotton Men's T-Shirt",
        price: 799,
        originalPrice: 1299,
        category: "fashion",
        brand: "UrbanWear",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80",
        description: "100% breathable combed organic cotton crewneck t-shirt."
    },
    {
        id: 6,
        name: "Lightweight Pro Running Shoes",
        price: 2499,
        originalPrice: 4299,
        category: "shoes",
        brand: "RunFast",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        description: "Responsive cushion running shoes with breathable mesh upper."
    }
];

const server = http.createServer((req, res) => {
    // Enable CORS for frontend fetches
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    if (pathname === '/api/products') {
        let result = [...products];

        // Search query filter
        if (query.search) {
            const q = query.search.toLowerCase();
            result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
        }

        // Category filter
        if (query.category && query.category !== 'all') {
            result = result.filter(p => p.category.toLowerCase() === query.category.toLowerCase());
        }

        // Sort filter
        if (query.sort === 'low') {
            result.sort((a, b) => a.price - b.price);
        } else if (query.sort === 'high') {
            result.sort((a, b) => b.price - a.price);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Endpoint not found' }));
    }
});

server.listen(PORT, () => {
    console.log(`ShopEasy API Server running at http://localhost:${PORT}/api/products`);
});
