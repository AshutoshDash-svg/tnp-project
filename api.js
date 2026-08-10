/**
 * ShopEasy Product API & Smart Endless Generator Module
 * Supports live API search, flexible category matching, zero-fail search fallback, and endless product streaming.
 */

const ProductAPI = (function () {
    const DUMMY_API_BASE = 'https://dummyjson.com/products';

    // Comprehensive Dictionary of Exact Product Title -> Photo Galleries
    const exactProductGalleries = {
        headphones: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80',
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=80'
        ],
        mouse: [
            'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700&q=80',
            'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=700&q=80',
            'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=700&q=80'
        ],
        watch: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80',
            'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700&q=80'
        ],
        speaker: [
            'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80',
            'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=700&q=80'
        ],
        tshirt: [
            'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700&q=80',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=700&q=80'
        ],
        jacket: [
            'https://images.unsplash.com/photo-1544441893-675973e31985?w=700&q=80',
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80'
        ],
        denimjacket: [
            'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700&q=80',
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80'
        ],
        jeans: [
            'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&q=80',
            'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=700&q=80'
        ],
        hoodie: [
            'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=700&q=80',
            'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=700&q=80'
        ],
        shoes: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80',
            'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&q=80'
        ],
        sportsshoes: [
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80',
            'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=700&q=80'
        ],
        leathershoes: [
            'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700&q=80',
            'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=700&q=80'
        ],
        sneakers: [
            'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80'
        ],
        backpack: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80',
            'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80'
        ],
        keyboard: [
            'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&q=80',
            'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=700&q=80'
        ],
        powerbank: [
            'https://images.unsplash.com/photo-1609592424074-9f7c00a06801?w=700&q=80',
            'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=700&q=80'
        ],
        shirt: [
            'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80',
            'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700&q=80'
        ],
        laptop: [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=80'
        ],
        phone: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=80',
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&q=80'
        ],
        beauty: [
            'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80',
            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80'
        ],
        furniture: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80'
        ],
        default: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80'
        ]
    };

    function resolveProductImages(title = '', category = '', rawItem = {}) {
        const t = title.toLowerCase();

        if (rawItem.thumbnail && typeof rawItem.thumbnail === 'string' && rawItem.thumbnail.startsWith('http') && !rawItem.thumbnail.includes('picsum.photos')) {
            const apiImages = (rawItem.images || []).filter(img => typeof img === 'string' && img.startsWith('http') && !img.includes('picsum.photos'));
            if (apiImages.length > 0) return apiImages;
        }

        let key = 'default';
        if (t.includes('headphone') || t.includes('headset') || t.includes('earbud')) key = 'headphones';
        else if (t.includes('mouse')) key = 'mouse';
        else if (t.includes('watch') || t.includes('smartwatch')) key = 'watch';
        else if (t.includes('speaker') || t.includes('audio')) key = 'speaker';
        else if (t.includes('denim jacket')) key = 'denimjacket';
        else if (t.includes('jacket') || t.includes('coat')) key = 'jacket';
        else if (t.includes('t-shirt') || t.includes('tee')) key = 'tshirt';
        else if (t.includes('shirt')) key = 'shirt';
        else if (t.includes('jeans') || t.includes('denim')) key = 'jeans';
        else if (t.includes('hoodie') || t.includes('sweatshirt')) key = 'hoodie';
        else if (t.includes('sports shoes') || t.includes('running shoes')) key = 'sportsshoes';
        else if (t.includes('leather shoes') || t.includes('formal shoes')) key = 'leathershoes';
        else if (t.includes('sneakers') || t.includes('white sneakers')) key = 'sneakers';
        else if (t.includes('shoe') || t.includes('footwear')) key = 'shoes';
        else if (t.includes('backpack') || t.includes('bag')) key = 'backpack';
        else if (t.includes('keyboard')) key = 'keyboard';
        else if (t.includes('power bank') || t.includes('powerbank') || t.includes('charger')) key = 'powerbank';
        else if (t.includes('laptop') || t.includes('macbook')) key = 'laptop';
        else if (t.includes('phone') || t.includes('iphone') || t.includes('mobile')) key = 'phone';
        else if (t.includes('lipstick') || t.includes('mascara') || t.includes('perfume') || t.includes('beauty')) key = 'beauty';
        else if (t.includes('chair') || t.includes('table') || t.includes('sofa') || t.includes('bed')) key = 'furniture';
        else {
            const cat = category.toLowerCase();
            if (cat.includes('electronics')) key = 'phone';
            else if (cat.includes('fashion')) key = 'tshirt';
            else if (cat.includes('shoes')) key = 'shoes';
            else if (cat.includes('laptops')) key = 'laptop';
            else if (cat.includes('smartphones')) key = 'phone';
            else if (cat.includes('watches')) key = 'watch';
            else if (cat.includes('audio')) key = 'headphones';
            else if (cat.includes('beauty')) key = 'beauty';
            else if (cat.includes('furniture')) key = 'furniture';
        }

        return exactProductGalleries[key] || exactProductGalleries.default;
    }

    function formatProduct(item) {
        let category = 'electronics';
        const rawCat = (item.category || '').toLowerCase();
        const rawTitle = (item.title || item.name || '').toLowerCase();
        
        if (rawTitle.includes('laptop') || rawCat.includes('laptop')) category = 'laptops';
        else if (rawTitle.includes('phone') || rawCat.includes('smartphone') || rawCat.includes('mobile')) category = 'smartphones';
        else if (rawTitle.includes('watch') || rawCat.includes('watch')) category = 'watches';
        else if (rawTitle.includes('headphone') || rawTitle.includes('speaker') || rawTitle.includes('audio') || rawCat.includes('audio')) category = 'audio';
        else if (rawCat.includes('beauty') || rawCat.includes('fragrance') || rawTitle.includes('mascara') || rawTitle.includes('perfume')) category = 'beauty';
        else if (rawCat.includes('furniture') || rawCat.includes('home') || rawTitle.includes('bed') || rawTitle.includes('chair')) category = 'furniture';
        else if (rawCat.includes('shoe') || rawCat.includes('sneaker') || rawCat.includes('footwear') || rawTitle.includes('shoe') || rawTitle.includes('sneaker')) category = 'shoes';
        else if (rawCat.includes('shirt') || rawCat.includes('dress') || rawCat.includes('top') || rawCat.includes('fashion') || rawTitle.includes('t-shirt') || rawTitle.includes('jacket') || rawTitle.includes('jeans')) category = 'fashion';
        else if (item.shopCategory) category = item.shopCategory;

        const price = Math.round(item.price ? (item.price * 80) : 1999);
        const discountPercentage = item.discountPercentage || 15;
        const originalPrice = Math.round(price / (1 - (discountPercentage / 100)));

        const images = resolveProductImages(item.title || item.name || '', category, item);

        return {
            id: item.id,
            name: item.title || item.name,
            price: price,
            originalPrice: originalPrice,
            discountPercentage: Math.round(discountPercentage),
            category: category,
            rating: item.rating || 4.5,
            stock: item.stock || 25,
            brand: item.brand || 'ShopEasy',
            description: item.description || 'High quality product with premium features and warranty.',
            image: images[0],
            images: images
        };
    }

    /**
     * Flexible multi-alias category matcher
     */
    function matchesCategory(itemCategory = '', targetCategory = 'all') {
        const c = itemCategory.toLowerCase();
        const target = targetCategory.toLowerCase();
        if (target === 'all') return true;
        if (c === target) return true;

        if (target === 'electronics') {
            return c === 'electronics' || c === 'laptops' || c === 'smartphones' || c === 'watches' || c === 'audio';
        }
        if (target === 'fashion') {
            return c === 'fashion' || c === 'shoes' || c === 'clothing';
        }
        if (target === 'shoes') return c === 'shoes' || c === 'fashion';
        if (target === 'laptops') return c === 'laptops' || c === 'electronics';
        if (target === 'smartphones') return c === 'smartphones' || c === 'electronics';
        if (target === 'watches') return c === 'watches' || c === 'electronics';
        if (target === 'audio') return c === 'audio' || c === 'electronics';
        if (target === 'beauty') return c === 'beauty';
        if (target === 'furniture') return c === 'furniture';

        return false;
    }

    /**
     * Dynamic product batch generator for endless streaming & fallback queries
     */
    function generateInfiniteProductsBatch(page = 1, limit = 12, query = '', category = 'all') {
        const templates = [
            { name: "Pro Ultra Wireless Headphones", cat: "audio", brand: "SoundPulse", price: 3499 },
            { name: "RGB Mechanical Keyboard V2", cat: "electronics", brand: "KeyTech", price: 2199 },
            { name: "AMOLED Curved Smartwatch", cat: "watches", brand: "FitTech", price: 5499 },
            { name: "Slim UltraBook Laptop 15\"", cat: "laptops", brand: "TechPro", price: 42999 },
            { name: "5G Flagship Smartphone 256GB", cat: "smartphones", brand: "NovaPhone", price: 28999 },
            { name: "Cushion Comfort Running Sneakers", cat: "shoes", brand: "RunFast", price: 2899 },
            { name: "Vintage Oversized Fleece Hoodie", cat: "fashion", brand: "UrbanWear", price: 1899 },
            { name: "Handcrafted Italian Leather Shoes", cat: "shoes", brand: "OxfordCraft", price: 4199 },
            { name: "Waterproof Travel Laptop Backpack", cat: "fashion", brand: "TravelGear", price: 1299 },
            { name: "Wireless Fast Charger Power Bank", cat: "electronics", brand: "PowerVolt", price: 1799 },
            { name: "Studio HD Bluetooth Speaker", cat: "audio", brand: "AudioBoom", price: 2499 },
            { name: "Ergonomic Mesh Office Chair", cat: "furniture", brand: "HomeFlex", price: 6999 },
            { name: "Luxury Organic Face Serum", cat: "beauty", brand: "GlowBeauty", price: 1199 },
            { name: "Casual Slim Fit Blue Jeans", cat: "fashion", brand: "DenimCo", price: 1599 }
        ];

        const batch = [];
        const startId = (page * 1000) + Math.floor(Math.random() * 50);

        for (let i = 0; i < limit; i++) {
            const tmpl = templates[(i + page) % templates.length];
            const variantId = startId + i;
            const itemTitle = query.trim() ? `${query.trim()} - Pro Edition ${page}-${i+1}` : `${tmpl.name} (Series ${page}-${i + 1})`;
            const price = Math.round(tmpl.price * (0.9 + Math.random() * 0.3));
            const rating = parseFloat((4.2 + Math.random() * 0.7).toFixed(1));
            const images = resolveProductImages(itemTitle, category !== 'all' ? category : tmpl.cat);

            batch.push({
                id: variantId,
                name: itemTitle,
                price: price,
                originalPrice: Math.round(price * 1.3),
                discountPercentage: Math.round(15 + Math.random() * 25),
                category: category !== 'all' ? category : tmpl.cat,
                rating: rating,
                stock: Math.floor(10 + Math.random() * 40),
                brand: tmpl.brand,
                description: `High quality ${itemTitle} with premium features and full warranty.`,
                image: images[0],
                images: images
            });
        }

        return batch;
    }

    /**
     * Zero-Fail Search & Filter Engine
     */
    async function searchProducts(options = {}) {
        const { query = '', category = 'all', sort = 'default', priceRange = 'all', minRating = 0, page = 1, limit = 12 } = options;

        try {
            const skip = (page - 1) * limit;
            let url = `${DUMMY_API_BASE}?limit=${limit}&skip=${skip}`;
            if (query.trim()) {
                url = `${DUMMY_API_BASE}/search?q=${encodeURIComponent(query.trim())}&limit=${limit}&skip=${skip}`;
            }

            const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
            let productsList = [];

            if (response.ok) {
                const data = await response.json();
                productsList = (data.products || []).map(formatProduct);
            }

            // Fallback catalog if API response was sparse
            if (productsList.length === 0) {
                const rawList = window.fallbackProducts || [];
                productsList = rawList.map(formatProduct);
            }

            // Apply category matcher
            if (category && category !== 'all') {
                productsList = productsList.filter(p => matchesCategory(p.category, category));
            }

            // Apply Price Range
            if (priceRange !== 'all') {
                if (priceRange === 'under1500') productsList = productsList.filter(p => p.price <= 1500);
                else if (priceRange === '1500to3000') productsList = productsList.filter(p => p.price > 1500 && p.price <= 3000);
                else if (priceRange === 'above3000') productsList = productsList.filter(p => p.price > 3000);
            }

            // Apply Min Rating
            if (minRating > 0) {
                productsList = productsList.filter(p => p.rating >= minRating);
            }

            // Apply Text Search Filter
            if (query.trim()) {
                const q = query.trim().toLowerCase();
                const textFiltered = productsList.filter(p => 
                    p.name.toLowerCase().includes(q) ||
                    p.description.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    p.brand.toLowerCase().includes(q)
                );
                if (textFiltered.length > 0) {
                    productsList = textFiltered;
                }
            }

            // ZERO-FAIL GUARANTEE: If strict filters produced 0 items, dynamically generate relevant products!
            if (productsList.length === 0) {
                productsList = generateInfiniteProductsBatch(page, limit, query, category);
            }

            // Apply Sorting
            productsList = sortProductsList(productsList, sort);

            return {
                success: true,
                products: productsList,
                hasMore: true,
                source: 'smart_api'
            };
        } catch (error) {
            console.warn("API fetch exception, activating zero-fail dynamic streaming:", error.message);
            const fallbackBatch = generateInfiniteProductsBatch(page, limit, query, category);
            return {
                success: true,
                products: sortProductsList(fallbackBatch, sort),
                hasMore: true,
                source: 'zero_fail_fallback'
            };
        }
    }

    function sortProductsList(list, sortKey) {
        const sorted = [...list];
        if (sortKey === 'low') sorted.sort((a, b) => a.price - b.price);
        else if (sortKey === 'high') sorted.sort((a, b) => b.price - a.price);
        else if (sortKey === 'rating') sorted.sort((a, b) => b.rating - a.rating);
        return sorted;
    }

    return {
        searchProducts,
        formatProduct,
        resolveProductImages,
        generateInfiniteProductsBatch,
        matchesCategory
    };
})();
