/**
 * ShopEasy React 18 Component Library
 * Modular components for Navbar, Hero, Category Pills, Extended Filters, Endless Load More, Product Cards, Detail Modal, Cart, Payment, Orders & Toasts.
 */

// ==============================================
// 1. NAVBAR COMPONENT
// ==============================================
function Navbar({ 
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    cartCount, 
    ordersCount, 
    isDark, 
    toggleTheme 
}) {
    return (
        <header>
            <nav className="navbar">
                <div className="logo" onClick={() => setActiveTab('shop')}>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <span>Shop<strong>Easy</strong></span>
                </div>

                <div className="search-box">
                    <i className="fa-solid fa-magnifying-glass search-icon"></i>
                    <input
                        type="text"
                        placeholder="Search products, brands, categories..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            if (activeTab !== 'shop') setActiveTab('shop');
                        }}
                        autoComplete="off"
                    />
                    {searchQuery && (
                        <button className="clear-search-btn" style={{ display: 'block' }} onClick={() => setSearchQuery('')}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}
                </div>

                <div className="nav-buttons">
                    <button 
                        className={`nav-home-btn ${activeTab === 'shop' ? 'active' : ''}`}
                        onClick={() => setActiveTab('shop')}
                    >
                        <i className="fa-solid fa-store"></i>
                        <span>Shop</span>
                    </button>

                    <button 
                        className={`nav-home-btn ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        <i className="fa-solid fa-boxes-packing"></i>
                        <span>My Orders</span>
                        {ordersCount > 0 && <span className="ordersBadgeCount badge-orders">{ordersCount}</span>}
                    </button>

                    <button id="darkBtn" onClick={toggleTheme} title="Toggle Theme">
                        <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
                    </button>

                    <button 
                        className="cart-btn"
                        onClick={() => setActiveTab('cart')}
                    >
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>Cart</span>
                        <span id="cartCount">{cartCount}</span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

// ==============================================
// 2. HERO COMPONENT
// ==============================================
function Hero({ onExploreClick }) {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <span className="hero-badge">
                    <i className="fa-solid fa-infinity"></i> Unlimited Endless Product Catalog
                </span>
                <h1>Discover Endless Amazing Products</h1>
                <p>Browse through an unlimited streaming collection of Electronics, Fashion, Footwear, & Accessories!</p>
                <button id="shopNow" onClick={onExploreClick}>
                    <span>Explore Collection</span>
                    <i className="fa-solid fa-arrow-down"></i>
                </button>
            </div>
        </section>
    );
}

// ==============================================
// 3. EXTENDED FILTER CONTROLS COMPONENT
// ==============================================
function FilterControls({ 
    selectedCategory, 
    setSelectedCategory, 
    sortKey, 
    setSortKey, 
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    onReset, 
    resultsCount,
    searchQuery,
    setSearchQuery
}) {
    const categoryPills = [
        { id: 'all', label: 'All Items', icon: 'fa-border-all' },
        { id: 'electronics', label: 'Electronics', icon: 'fa-bolt' },
        { id: 'fashion', label: 'Fashion', icon: 'fa-shirt' },
        { id: 'shoes', label: 'Shoes', icon: 'fa-shoe-prints' },
        { id: 'laptops', label: 'Laptops', icon: 'fa-laptop' },
        { id: 'smartphones', label: 'Phones', icon: 'fa-mobile-screen-button' },
        { id: 'watches', label: 'Watches', icon: 'fa-stopwatch' },
        { id: 'audio', label: 'Audio', icon: 'fa-headphones' },
        { id: 'beauty', label: 'Beauty', icon: 'fa-pump-soap' },
        { id: 'furniture', label: 'Furniture', icon: 'fa-couch' }
    ];

    return (
        <section className="filter-section" id="catalogSection">
            <div className="filter-left">
                <h2 className="section-title">Product Catalog</h2>
                <span className="results-count">
                    Loaded {resultsCount} endless products
                </span>
            </div>

            {/* Category Pill Selector Strip */}
            <div className="category-pills-container">
                {categoryPills.map(cat => (
                    <button
                        key={cat.id}
                        className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat.id)}
                    >
                        <i className={`fa-solid ${cat.icon}`}></i>
                        <span>{cat.label}</span>
                    </button>
                ))}
            </div>

            <div className="filter-controls">
                <div className="control-group">
                    <label><i className="fa-solid fa-list"></i> Category:</label>
                    <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                        <option value="all">All Categories</option>
                        <option value="electronics">Electronics (All)</option>
                        <option value="fashion">Fashion & Apparel</option>
                        <option value="shoes">Footwear & Shoes</option>
                        <option value="laptops">Laptops & Computers</option>
                        <option value="smartphones">Mobile Phones</option>
                        <option value="watches">Smartwatches</option>
                        <option value="audio">Audio & Headphones</option>
                        <option value="beauty">Beauty & Cosmetics</option>
                        <option value="furniture">Home & Furniture</option>
                    </select>
                </div>

                <div className="control-group">
                    <label><i className="fa-solid fa-indian-rupee-sign"></i> Price:</label>
                    <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                        <option value="all">All Prices</option>
                        <option value="under1500">Under ₹1,500</option>
                        <option value="1500to3000">₹1,500 - ₹3,000</option>
                        <option value="above3000">Above ₹3,000</option>
                    </select>
                </div>

                <div className="control-group">
                    <label><i className="fa-solid fa-star"></i> Rating:</label>
                    <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
                        <option value={0}>All Ratings</option>
                        <option value={4.5}>4.5★ & Above</option>
                        <option value={4.0}>4.0★ & Above</option>
                    </select>
                </div>

                <div className="control-group">
                    <label><i className="fa-solid fa-sort"></i> Sort By:</label>
                    <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
                        <option value="default">Featured</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>

                <button className="reset-btn" onClick={onReset} title="Reset Filters">
                    <i className="fa-solid fa-rotate-left"></i> Reset
                </button>
            </div>

            {searchQuery && (
                <div className="active-search-chip" style={{ width: '100%', marginTop: '10px' }}>
                    <span>Showing results for: <strong>"{searchQuery}"</strong></span>
                    <button onClick={() => setSearchQuery('')}><i className="fa-solid fa-xmark"></i></button>
                </div>
            )}
        </section>
    );
}

// ==============================================
// 4. PRODUCT CARD & GRID COMPONENTS
// ==============================================
function ProductCard({ product, onSelect, onAddToCart }) {
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;
        let stars = [];

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars.push(<i key={i} className="fa-solid fa-star"></i>);
            } else if (i === fullStars + 1 && hasHalf) {
                stars.push(<i key={i} className="fa-solid fa-star-half-stroke"></i>);
            } else {
                stars.push(<i key={i} className="fa-regular fa-star"></i>);
            }
        }
        return <div className="stars">{stars}</div>;
    };

    return (
        <div className="product-card">
            <div className="card-image-wrap" onClick={() => onSelect(product)}>
                <img 
                    src={product.image} 
                    alt={product.name} 
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'; }}
                />
                <span className="category-badge">{product.category}</span>
                {product.discountPercentage && (
                    <span className="discount-tag">-{product.discountPercentage}%</span>
                )}
            </div>

            <div className="product-info">
                <div className="rating-box">
                    {renderStars(product.rating)}
                    <span className="rating-val">({product.rating})</span>
                </div>

                <h3 className="product-title" onClick={() => onSelect(product)}>{product.name}</h3>
                <p className="brand-name">{product.brand || 'ShopEasy'}</p>

                <div className="price-wrap">
                    <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice && (
                        <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                </div>

                <div className="card-actions">
                    <button className="btn-detail" onClick={() => onSelect(product)}>
                        <i className="fa-solid fa-eye"></i> Details
                    </button>
                    <button className="btn-add-cart" onClick={() => onAddToCart(product)}>
                        <i className="fa-solid fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    );
}

// ==============================================
// 5. ENDLESS LOAD MORE COMPONENT
// ==============================================
function EndlessLoadMore({ onLoadMore, isLoadingMore }) {
    return (
        <div className="endless-load-section">
            <button 
                className="btn-load-more"
                onClick={onLoadMore}
                disabled={isLoadingMore}
            >
                {isLoadingMore ? (
                    <span><i className="fa-solid fa-spinner fa-spin"></i> Loading Endless Products...</span>
                ) : (
                    <span><i className="fa-solid fa-plus-circle"></i> Load More Products (Endless Streaming)</span>
                )}
            </button>
        </div>
    );
}

// ==============================================
// 6. PRODUCT DETAIL MODAL COMPONENT (WITH GALLERY)
// ==============================================
function ProductDetailModal({ product, onClose, onAddToCart }) {
    if (!product) return null;

    const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
    const [activeImg, setActiveImg] = React.useState(gallery[0]);

    React.useEffect(() => {
        if (product) setActiveImg(gallery[0]);
    }, [product]);

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><i className="fa-solid fa-xmark"></i></button>
                <div className="modal-body">
                    <div className="modal-grid">
                        <div className="modal-gallery-col">
                            <div className="modal-img-container">
                                <img src={activeImg} alt={product.name} />
                            </div>

                            {gallery.length > 1 && (
                                <div className="gallery-thumbs-strip">
                                    {gallery.map((imgUrl, idx) => (
                                        <div 
                                            key={idx}
                                            className={`thumb-box ${activeImg === imgUrl ? 'active' : ''}`}
                                            onClick={() => setActiveImg(imgUrl)}
                                        >
                                            <img src={imgUrl} alt={`angle ${idx + 1}`} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="modal-details">
                            <span className="category-badge">{product.category}</span>
                            <h2>{product.name}</h2>
                            <p className="brand-name">Brand: <strong>{product.brand || 'ShopEasy'}</strong></p>
                            
                            <div className="rating-box margin-y">
                                <span className="rating-val">Rating: {product.rating} / 5</span>
                            </div>

                            <div className="price-wrap margin-y">
                                <span className="price-lg">₹{product.price.toLocaleString('en-IN')}</span>
                                {product.originalPrice && (
                                    <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                                )}
                            </div>

                            <p className="product-description">{product.description}</p>

                            <div className="stock-status in-stock">
                                <i className="fa-solid fa-circle-check"></i>
                                In Stock ({product.stock || 20} available)
                            </div>

                            <button 
                                className="btn-primary modal-add-btn" 
                                onClick={() => { onAddToCart(product); onClose(); }}
                            >
                                <i className="fa-solid fa-cart-plus"></i> Add To Shopping Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==============================================
// 7. TOAST CONTAINER COMPONENT
// ==============================================
function ToastContainer({ messages }) {
    return (
        <div className="toast-container">
            {messages.map(msg => (
                <div key={msg.id} className={`toast toast-${msg.type}`}>
                    <i className={`fa-solid ${msg.type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}`}></i>
                    <span>{msg.text}</span>
                </div>
            ))}
        </div>
    );
}
