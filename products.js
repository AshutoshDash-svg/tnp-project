const fallbackProducts = [
    {
        id: 101,
        name: "Wireless ANC Headphones",
        price: 2999,
        originalPrice: 4999,
        discountPercentage: 40,
        category: "electronics",
        brand: "SoundPulse",
        rating: 4.8,
        stock: 18,
        description: "Immersive noise canceling wireless headphones with up to 30 hours battery life and crystal clear HD sound.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80"
        ]
    },
    {
        id: 102,
        name: "RGB Ergonomic Gaming Mouse",
        price: 1499,
        originalPrice: 2499,
        discountPercentage: 40,
        category: "electronics",
        brand: "HyperGamer",
        rating: 4.6,
        stock: 35,
        description: "High precision 12,000 DPI optical sensor gaming mouse with customizable RGB lighting and ergonomic grip.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80",
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=700&q=80",
            "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=700&q=80"
        ]
    },
    {
        id: 103,
        name: "Fitness Tracker Smart Watch",
        price: 4999,
        originalPrice: 7999,
        discountPercentage: 37,
        category: "electronics",
        brand: "FitTech",
        rating: 4.7,
        stock: 12,
        description: "AMOLED full touch display smart watch with heart rate monitoring, SPO2 tracking, and 14 sport modes.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80",
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700&q=80"
        ]
    },
    {
        id: 104,
        name: "Portable Bluetooth Speaker",
        price: 1999,
        originalPrice: 3499,
        discountPercentage: 42,
        category: "electronics",
        brand: "AudioBoom",
        rating: 4.5,
        stock: 22,
        description: "Waterproof IPX7 portable speaker delivering 360-degree bass sound and continuous 12-hour playtime.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80",
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80"
        ]
    },
    {
        id: 105,
        name: "Premium Cotton Men's T-Shirt",
        price: 799,
        originalPrice: 1299,
        discountPercentage: 38,
        category: "fashion",
        brand: "UrbanWear",
        rating: 4.3,
        stock: 50,
        description: "100% breathable combed organic cotton crewneck t-shirt perfect for casual everyday wear.",
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=700&q=80"
        ]
    },
    {
        id: 106,
        name: "Stylish Women's Winter Jacket",
        price: 1899,
        originalPrice: 3299,
        discountPercentage: 42,
        category: "fashion",
        brand: "VogueStyle",
        rating: 4.9,
        stock: 15,
        description: "Warm fleece-lined winter jacket with adjustable waist tie and wind-resistant outer shell.",
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1544441893-675973e31985?w=700&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80"
        ]
    },
    {
        id: 107,
        name: "Classic Slim Fit Blue Jeans",
        price: 1299,
        originalPrice: 2199,
        discountPercentage: 40,
        category: "fashion",
        brand: "DenimCo",
        rating: 4.4,
        stock: 28,
        description: "Durable stretch denim jeans with traditional 5-pocket styling and comfortable slim fit fit.",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&q=80",
            "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=700&q=80"
        ]
    },
    {
        id: 108,
        name: "Cozy Fleece Casual Hoodie",
        price: 1699,
        originalPrice: 2799,
        discountPercentage: 39,
        category: "fashion",
        brand: "UrbanWear",
        rating: 4.6,
        stock: 20,
        description: "Soft heavy-weight fleece hoodie featuring kangaroo pocket and ribbed cuffs for maximum warmth.",
        image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80",
            "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=700&q=80"
        ]
    },
    {
        id: 109,
        name: "Lightweight Pro Running Shoes",
        price: 2499,
        originalPrice: 4299,
        discountPercentage: 41,
        category: "shoes",
        brand: "RunFast",
        rating: 4.8,
        stock: 30,
        description: "Responsive cushion running shoes with breathable mesh upper and shock-absorbing rubber outsole.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&q=80"
        ]
    },
    {
        id: 110,
        name: "High-Performance Sports Sneakers",
        price: 3199,
        originalPrice: 5499,
        discountPercentage: 41,
        category: "shoes",
        brand: "ProAthlete",
        rating: 4.7,
        stock: 14,
        description: "Versatile cross-training sports shoes designed for gym workouts, court play, and outdoor cardio.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
            "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=700&q=80"
        ]
    },
    {
        id: 111,
        name: "Genuine Leather Formal Shoes",
        price: 3599,
        originalPrice: 5999,
        discountPercentage: 40,
        category: "shoes",
        brand: "OxfordCraft",
        rating: 4.9,
        stock: 10,
        description: "Handcrafted genuine leather Oxford shoes with cushioned footbed and polished classic toe finish.",
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700&q=80",
            "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=700&q=80"
        ]
    },
    {
        id: 112,
        name: "Streetwear Canvas Sneakers",
        price: 2299,
        originalPrice: 3899,
        discountPercentage: 41,
        category: "shoes",
        brand: "StreetStyle",
        rating: 4.5,
        stock: 25,
        description: "Trendy high-top canvas sneakers with vulcanized rubber sole and padded collar support.",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80"
        ]
    },
    {
        id: 113,
        name: "Water-Resistant Laptop Backpack",
        price: 999,
        originalPrice: 1799,
        discountPercentage: 44,
        category: "fashion",
        brand: "TravelGear",
        rating: 4.6,
        stock: 40,
        description: "Spacious 15.6 inch laptop backpack with USB charging port and anti-theft hidden pocket.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80"
        ]
    },
    {
        id: 114,
        name: "Slim Mechanical Gaming Keyboard",
        price: 1799,
        originalPrice: 2999,
        discountPercentage: 40,
        category: "electronics",
        brand: "KeyTech",
        rating: 4.7,
        stock: 19,
        description: "Tactile mechanical switches keyboard with rainbow backlight modes and durable aluminum frame.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80",
            "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=700&q=80"
        ]
    },
    {
        id: 115,
        name: "Ultra Slim Wireless Power Bank",
        price: 1499,
        originalPrice: 2499,
        discountPercentage: 40,
        category: "electronics",
        brand: "PowerVolt",
        rating: 4.4,
        stock: 33,
        description: "10,000mAh magnetic fast wireless power bank with dual Type-C fast charge outputs.",
        image: "https://images.unsplash.com/photo-1609592424074-9f7c00a06801?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1609592424074-9f7c00a06801?w=700&q=80",
            "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=700&q=80"
        ]
    },
    {
        id: 116,
        name: "Modern Slim Fit Formal Shirt",
        price: 1199,
        originalPrice: 1999,
        discountPercentage: 40,
        category: "fashion",
        brand: "FormalStyle",
        rating: 4.5,
        stock: 25,
        description: "Crisp cotton slim fit formal button-down shirt ideal for business and formal occasions.",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80",
            "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700&q=80"
        ]
    },
    {
        id: 117,
        name: "Minimalist White Leather Sneakers",
        price: 2799,
        originalPrice: 4499,
        discountPercentage: 38,
        category: "shoes",
        brand: "UrbanWalk",
        rating: 4.8,
        stock: 16,
        description: "Clean minimalist white leather sneakers featuring MemoryFoam insoles and anti-slip rubber soles.",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80",
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&q=80"
        ]
    },
    {
        id: 118,
        name: "Denim Casual Trucker Jacket",
        price: 2499,
        originalPrice: 3999,
        discountPercentage: 37,
        category: "fashion",
        brand: "DenimCo",
        rating: 4.7,
        stock: 22,
        description: "Classic vintage wash denim trucker jacket with metal button closures and dual chest pockets.",
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700&q=80",
        images: [
            "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80"
        ]
    }
];

// Global aliases
window.fallbackProducts = fallbackProducts;
const products = fallbackProducts;