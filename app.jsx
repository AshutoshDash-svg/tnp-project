/**
 * ShopEasy Root React 18 Application Component (app.jsx)
 * Manages global SPA state, endless product streaming, zero-fail search, payment processing & order history.
 */

function App() {
    // ----------------------------------------------------
    // GLOBAL STATE
    // ----------------------------------------------------
    const [activeTab, setActiveTab] = React.useState('shop'); // 'shop' | 'cart' | 'orders'
    const [isDark, setIsDark] = React.useState(() => localStorage.getItem('theme') === 'dark');
    
    // Product Search & Filter State
    const [products, setProducts] = React.useState([]);
    const [page, setPage] = React.useState(1);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [selectedCategory, setSelectedCategory] = React.useState('all');
    const [sortKey, setSortKey] = React.useState('default');
    const [priceRange, setPriceRange] = React.useState('all');
    const [minRating, setMinRating] = React.useState(0);

    const [loading, setLoading] = React.useState(true);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);
    const [selectedProductModal, setSelectedProductModal] = React.useState(null);

    // Cart State
    const [cart, setCart] = React.useState(() => {
        try {
            return JSON.parse(localStorage.getItem('cart')) || [];
        } catch (e) {
            return [];
        }
    });

    // Orders History State
    const [ordersHistory, setOrdersHistory] = React.useState(() => {
        return typeof OrdersAPI !== 'undefined' ? OrdersAPI.getOrders() : [];
    });

    // Coupon & Payment State
    const [couponCodeInput, setCouponCodeInput] = React.useState('');
    const [activeCoupon, setActiveCoupon] = React.useState(null);
    const [couponStatus, setCouponStatus] = React.useState(null);

    const [isPaymentModalOpen, setIsPaymentModalOpen] = React.useState(false);
    const [paymentMethod, setPaymentMethod] = React.useState('upi');
    const [upiIdInput, setUpiIdInput] = React.useState('user@gpay');
    const [cardNumberInput, setCardNumberInput] = React.useState('4532 8912 3456 7890');
    const [cardExpiryInput, setCardExpiryInput] = React.useState('12/28');
    const [cardCvvInput, setCardCvvInput] = React.useState('888');
    const [bankSelectInput, setBankSelectInput] = React.useState('HDFC Bank');
    const [isOtpStep, setIsOtpStep] = React.useState(false);
    const [otpInputVal, setOtpInputVal] = React.useState('582910');
    const [isProcessingPayment, setIsProcessingPayment] = React.useState(false);
    const [receiptData, setReceiptData] = React.useState(null);
    const [selectedInvoice, setSelectedInvoice] = React.useState(null);

    // Toast Notifications State
    const [toasts, setToasts] = React.useState([]);

    // ----------------------------------------------------
    // INITIALIZATION & EFFECTS
    // ----------------------------------------------------
    React.useEffect(() => {
        if (isDark) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    React.useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // Reset page and fetch products on Search / Filter change
    React.useEffect(() => {
        setPage(1);
        const timer = setTimeout(async () => {
            setLoading(true);
            const res = await ProductAPI.searchProducts({
                query: searchQuery,
                category: selectedCategory,
                sort: sortKey,
                priceRange: priceRange,
                minRating: minRating,
                page: 1,
                limit: 12
            });
            setProducts(res.products || []);
            setLoading(false);
        }, 200);

        return () => clearTimeout(timer);
    }, [searchQuery, selectedCategory, sortKey, priceRange, minRating]);

    // Load More Endless Batch Function
    const handleLoadMore = async () => {
        if (isLoadingMore) return;
        setIsLoadingMore(true);

        const nextPage = page + 1;
        const res = await ProductAPI.searchProducts({
            query: searchQuery,
            category: selectedCategory,
            sort: sortKey,
            priceRange: priceRange,
            minRating: minRating,
            page: nextPage,
            limit: 12
        });

        const newItems = res.products || [];
        setProducts(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const uniqueNew = newItems.filter(p => !existingIds.has(p.id));
            return [...prev, ...uniqueNew];
        });

        setPage(nextPage);
        setIsLoadingMore(false);
        showToast(`Loaded ${newItems.length} more products!`, 'info');
    };

    // ----------------------------------------------------
    // HELPERS & ACTIONS
    // ----------------------------------------------------
    const showToast = (text, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, text, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    const handleAddToCart = (product) => {
        setCart(prev => [...prev, {
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice || product.price,
            category: product.category,
            image: product.image,
            brand: product.brand || 'ShopEasy'
        }]);
        showToast(`"${product.name}" added to cart!`, 'success');
    };

    const groupedCart = React.useMemo(() => {
        const map = {};
        cart.forEach(item => {
            if (!item || !item.id) return;
            if (map[item.id]) {
                map[item.id].quantity += 1;
            } else {
                map[item.id] = { ...item, quantity: 1 };
            }
        });
        return Object.values(map);
    }, [cart]);

    const subtotalPrice = React.useMemo(() => {
        return groupedCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }, [groupedCart]);

    const couponDiscountAmount = React.useMemo(() => {
        if (!activeCoupon) return 0;
        const res = CouponAPI.applyCoupon(activeCoupon.code, subtotalPrice, groupedCart);
        return res.success ? res.discountAmount : 0;
    }, [activeCoupon, subtotalPrice, groupedCart]);

    const finalPayableAmount = Math.max(0, subtotalPrice - couponDiscountAmount);

    const handleIncreaseQty = (id) => {
        const target = cart.find(i => i.id === id);
        if (target) setCart(prev => [...prev, { ...target }]);
    };

    const handleDecreaseQty = (id) => {
        const index = cart.findIndex(i => i.id === id);
        if (index !== -1) {
            setCart(prev => {
                const copy = [...prev];
                copy.splice(index, 1);
                return copy;
            });
        }
    };

    const handleRemoveItem = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
        showToast('Item removed from cart', 'info');
    };

    const handleClearCart = () => {
        if (cart.length === 0) return;
        if (confirm('Clear all items from your cart?')) {
            setCart([]);
            setActiveCoupon(null);
            showToast('Cart cleared', 'info');
        }
    };

    const handleApplyCouponCode = () => {
        if (!couponCodeInput.trim()) {
            setCouponStatus({ text: 'Please enter a coupon code', type: 'error' });
            return;
        }
        const res = CouponAPI.applyCoupon(couponCodeInput, subtotalPrice, groupedCart);
        if (res.success) {
            setActiveCoupon(res.coupon);
            setCouponStatus({ text: res.message, type: 'success' });
            showToast(`Coupon "${res.coupon.code}" applied!`, 'success');
        } else {
            setActiveCoupon(null);
            setCouponStatus({ text: res.message, type: 'error' });
        }
    };

    const handleAutoGenerateCouponClick = () => {
        if (subtotalPrice === 0) {
            showToast('Add items to your cart first to generate custom coupons!', 'warning');
            return;
        }
        const auto = CouponAPI.generateAutoCoupon(15, 35);
        setCouponCodeInput(auto.code);
        const res = CouponAPI.applyCoupon(auto.code, subtotalPrice, groupedCart);
        if (res.success) {
            setActiveCoupon(res.coupon);
            setCouponStatus({ text: auto.message, type: 'success' });
            showToast(`🎉 Coupon "${auto.code}" auto-generated! Saved ${auto.discountValue}%`, 'success');
        }
    };

    const handleExecutePayment = async () => {
        if (paymentMethod === 'card' && !isOtpStep) {
            setIsOtpStep(true);
            return;
        }

        setIsProcessingPayment(true);

        const details = paymentMethod === 'upi' ? { upiId: upiIdInput } :
                        paymentMethod === 'card' ? { cardNumber: cardNumberInput } :
                        paymentMethod === 'netbanking' ? { bank: bankSelectInput } : {};

        const res = await PaymentAPI.processPayment({
            method: paymentMethod,
            details,
            amount: finalPayableAmount,
            items: groupedCart,
            coupon: activeCoupon
        });

        setIsProcessingPayment(false);
        setIsOtpStep(false);

        if (res.success) {
            const newOrder = OrdersAPI.saveOrder(res);
            setOrdersHistory(OrdersAPI.getOrders());

            setIsPaymentModalOpen(false);
            setReceiptData(res);
            setCart([]);
            setActiveCoupon(null);
            showToast('🎉 Order placed successfully!', 'success');
        } else {
            showToast(res.message, 'error');
        }
    };

    const handleReorder = (orderId) => {
        const res = OrdersAPI.reorderItems(orderId);
        if (res.success) {
            setCart(JSON.parse(localStorage.getItem('cart')) || []);
            showToast(res.message, 'success');
            setActiveTab('cart');
        } else {
            showToast(res.message, 'error');
        }
    };

    // ----------------------------------------------------
    // RENDER SPA VIEWS
    // ----------------------------------------------------
    return (
        <React.Fragment>
            <ToastContainer messages={toasts} />

            <Navbar 
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                cartCount={cart.length}
                ordersCount={ordersHistory.length}
                isDark={isDark}
                toggleTheme={() => setIsDark(!isDark)}
            />

            {/* VIEW 1: SHOP CATALOG WITH ENDLESS SCROLL */}
            {activeTab === 'shop' && (
                <main>
                    <Hero onExploreClick={() => {
                        const target = document.getElementById('catalogSection');
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                    }} />

                    <FilterControls 
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        sortKey={sortKey}
                        setSortKey={setSortKey}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        minRating={minRating}
                        setMinRating={setMinRating}
                        resultsCount={products.length}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        onReset={() => {
                            setSearchQuery('');
                            setSelectedCategory('all');
                            setSortKey('default');
                            setPriceRange('all');
                            setMinRating(0);
                        }}
                    />

                    <section className="products">
                        {loading ? (
                            <div className="product-grid">
                                {Array(6).fill(0).map((_, i) => (
                                    <div key={i} className="product-card skeleton-card">
                                        <div className="skeleton skeleton-img"></div>
                                        <div className="product-info">
                                            <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
                                            <div className="skeleton skeleton-text" style={{ width: '40%' }}></div>
                                            <div className="skeleton skeleton-btn"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <React.Fragment>
                                <div className="product-grid">
                                    {products.map(p => (
                                        <ProductCard 
                                            key={p.id}
                                            product={p}
                                            onSelect={setSelectedProductModal}
                                            onAddToCart={handleAddToCart}
                                        />
                                    ))}
                                </div>

                                <EndlessLoadMore 
                                    onLoadMore={handleLoadMore}
                                    isLoadingMore={isLoadingMore}
                                />
                            </React.Fragment>
                        )}
                    </section>
                </main>
            )}

            {/* VIEW 2: CART & CHECKOUT */}
            {activeTab === 'cart' && (
                <main className="cart-page-wrapper">
                    <div className="cart-header">
                        <h1><i className="fa-solid fa-cart-shopping"></i> Shopping Cart</h1>
                        <p>Review items, apply promo discount coupons, and complete secure checkout.</p>
                    </div>

                    <div className="cart-layout">
                        <section className="cart-items-section">
                            {groupedCart.length === 0 ? (
                                <div className="empty-cart-card">
                                    <div className="empty-cart-icon"><i className="fa-solid fa-cart-flatbed font-50"></i></div>
                                    <h2>Your Cart is Currently Empty</h2>
                                    <p>Looks like you haven't added any items to your cart yet.</p>
                                    <button className="btn-primary-lg" onClick={() => setActiveTab('shop')}>
                                        <i className="fa-solid fa-bag-shopping"></i> Start Shopping Now
                                    </button>
                                </div>
                            ) : (
                                groupedCart.map(item => (
                                    <div key={item.id} className="cart-item-card">
                                        <div className="cart-item-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>

                                        <div className="cart-item-info">
                                            <h3>{item.name}</h3>
                                            <p className="brand-text">{item.brand || 'ShopEasy'}</p>
                                            <span className="unit-price">₹{item.price.toLocaleString('en-IN')} each</span>
                                        </div>

                                        <div className="quantity-control">
                                            <button className="qty-btn" onClick={() => handleDecreaseQty(item.id)}>-</button>
                                            <span className="qty-val">{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => handleIncreaseQty(item.id)}>+</button>
                                        </div>

                                        <div className="cart-item-total">
                                            <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                        </div>

                                        <button className="remove-btn" onClick={() => handleRemoveItem(item.id)}>
                                            <i className="fa-solid fa-trash-can"></i>
                                        </button>
                                    </div>
                                ))
                            )}
                        </section>

                        <section className="summary-section">
                            <div className="summary-card coupon-card">
                                <h3><i className="fa-solid fa-ticket"></i> Apply Promo Coupon</h3>
                                <p className="coupon-sub">Use <strong>WELCOME10</strong> (10% off), <strong>EASY20</strong> (20% off), or generate a secret lucky coupon!</p>
                                
                                <div className="coupon-form">
                                    <input 
                                        type="text" 
                                        placeholder="Enter Coupon Code" 
                                        value={couponCodeInput}
                                        onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                                    />
                                    <button className="btn-apply-coupon" onClick={handleApplyCouponCode}>Apply</button>
                                </div>

                                <button className="btn-auto-coupon" onClick={handleAutoGenerateCouponClick}>
                                    <i className="fa-solid fa-wand-magic-sparkles"></i> Auto-Generate Lucky Coupon
                                </button>

                                {couponStatus && (
                                    <div className={`coupon-status ${couponStatus.type}`}>
                                        {couponStatus.text}
                                    </div>
                                )}
                            </div>

                            <div className="summary-card">
                                <h2>Order Summary</h2>
                                
                                <div className="summary-details">
                                    <div className="summary-row">
                                        <span>Items Count</span>
                                        <span>{cart.length}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Subtotal</span>
                                        <span>₹{subtotalPrice.toLocaleString('en-IN')}</span>
                                    </div>
                                    {activeCoupon && (
                                        <div className="summary-row discount-row">
                                            <span>Coupon Discount (<strong>{activeCoupon.code}</strong>)</span>
                                            <span>-₹{couponDiscountAmount.toLocaleString('en-IN')}</span>
                                        </div>
                                    )}
                                    <div className="summary-row">
                                        <span>Est. Shipping</span>
                                        <span className="free-shipping">FREE</span>
                                    </div>
                                    <hr />
                                    <div className="summary-row total-row">
                                        <span>Total Payable</span>
                                        <span>₹{finalPayableAmount.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                <button className="btn-checkout" onClick={() => {
                                    if (cart.length === 0) {
                                        showToast('Cart is empty!', 'warning');
                                    } else {
                                        setIsPaymentModalOpen(true);
                                    }
                                }}>
                                    <i className="fa-solid fa-lock"></i> Proceed To Checkout
                                </button>

                                <button className="btn-clear" onClick={handleClearCart}>
                                    <i className="fa-solid fa-trash"></i> Clear Cart
                                </button>
                            </div>
                        </section>
                    </div>
                </main>
            )}

            {/* VIEW 3: MY ORDERS HISTORY */}
            {activeTab === 'orders' && (
                <main className="cart-page-wrapper">
                    <div className="cart-header">
                        <h1><i className="fa-solid fa-boxes-packing"></i> My Orders History</h1>
                        <p>Track your past purchases, view transaction receipts, and re-order items with one click.</p>
                    </div>

                    <div className="orders-container">
                        {ordersHistory.length === 0 ? (
                            <div className="empty-cart-card">
                                <div className="empty-cart-icon"><i className="fa-solid fa-box-open font-50"></i></div>
                                <h2>No Past Orders Found</h2>
                                <p>You haven't placed any orders yet. Explore our store catalog and discover great deals!</p>
                                <button className="btn-primary-lg" onClick={() => setActiveTab('shop')}>
                                    <i className="fa-solid fa-bag-shopping"></i> Explore Products
                                </button>
                            </div>
                        ) : (
                            ordersHistory.map(order => (
                                <div key={order.id} className="order-card-box">
                                    <div className="order-card-header">
                                        <div className="order-id-wrap">
                                            <h3>Order {order.id}</h3>
                                            <span className="txn-code">{order.transactionId}</span>
                                        </div>
                                        <div className="order-meta-wrap">
                                            <span className={`status-pill status-${(order.status || 'Processing').toLowerCase().replace(' ', '-')}`}>
                                                <i className="fa-solid fa-circle"></i> {order.status || 'Processing'}
                                            </span>
                                            <span className="order-date"><i className="fa-regular fa-calendar"></i> {order.timestamp}</span>
                                        </div>
                                    </div>

                                    <div className="delivery-tracker">
                                        <div className="tracker-step active">
                                            <div className="step-dot"><i className="fa-solid fa-check"></i></div>
                                            <span>Placed</span>
                                        </div>
                                        <div className="tracker-step active">
                                            <div className="step-dot"><i className="fa-solid fa-truck"></i></div>
                                            <span>Processing</span>
                                        </div>
                                        <div className="tracker-step">
                                            <div className="step-dot"><i className="fa-solid fa-house-chimney"></i></div>
                                            <span>Est. Delivery: {order.estimatedDelivery}</span>
                                        </div>
                                    </div>

                                    <div className="order-items-preview">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="order-item-chip">
                                                <img src={item.image} alt={item.name} />
                                                <div className="order-item-details">
                                                    <span className="title">{item.name}</span>
                                                    <span className="meta">{item.quantity} x ₹{item.price.toLocaleString('en-IN')}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="order-card-footer">
                                        <div className="order-total-paid">
                                            <span>Total Paid ({order.paymentMethod}):</span>
                                            <strong>₹{order.amountPaid.toLocaleString('en-IN')}</strong>
                                        </div>

                                        <div className="order-actions">
                                            <button className="btn-invoice" onClick={() => setSelectedInvoice(order)}>
                                                <i className="fa-solid fa-receipt"></i> View Invoice
                                            </button>
                                            <button className="btn-reorder" onClick={() => handleReorder(order.id)}>
                                                <i className="fa-solid fa-rotate"></i> Re-Order Items
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </main>
            )}

            {/* PRODUCT DETAIL MODAL */}
            {selectedProductModal && (
                <ProductDetailModal 
                    product={selectedProductModal}
                    onClose={() => setSelectedProductModal(null)}
                    onAddToCart={handleAddToCart}
                />
            )}

            {/* PAYMENT GATEWAY MODAL */}
            {isPaymentModalOpen && (
                <div className="modal-backdrop" onClick={() => setIsPaymentModalOpen(false)}>
                    <div className="modal-content payment-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setIsPaymentModalOpen(false)}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        <div className="modal-header">
                            <h2><i className="fa-solid fa-shield-cat"></i> Secure Payment Gateway</h2>
                            <p>Select payment method and authorize checkout.</p>
                        </div>

                        <div className="payment-tabs">
                            {['upi', 'card', 'netbanking', 'cod'].map(m => (
                                <button 
                                    key={m} 
                                    className={`payment-tab ${paymentMethod === m ? 'active' : ''}`}
                                    onClick={() => setPaymentMethod(m)}
                                >
                                    {m === 'upi' ? 'UPI / GPay' : m === 'card' ? 'Card' : m === 'netbanking' ? 'Net Banking' : 'COD'}
                                </button>
                            ))}
                        </div>

                        <div className="payment-body">
                            <div className="pay-amount-box">
                                <span>Total Payable Amount:</span>
                                <strong>₹{finalPayableAmount.toLocaleString('en-IN')}</strong>
                            </div>

                            {paymentMethod === 'upi' && (
                                <div className="method-form">
                                    <label>UPI ID (VPA):</label>
                                    <input type="text" value={upiIdInput} onChange={(e) => setUpiIdInput(e.target.value)} />
                                </div>
                            )}

                            {paymentMethod === 'card' && (
                                <div className="method-form">
                                    <label>Card Number:</label>
                                    <input type="text" value={cardNumberInput} onChange={(e) => setCardNumberInput(e.target.value)} />
                                    <div className="form-row">
                                        <div>
                                            <label>Expiry:</label>
                                            <input type="text" value={cardExpiryInput} onChange={(e) => setCardExpiryInput(e.target.value)} />
                                        </div>
                                        <div>
                                            <label>CVV:</label>
                                            <input type="password" value={cardCvvInput} onChange={(e) => setCardCvvInput(e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'netbanking' && (
                                <div className="method-form">
                                    <label>Select Bank:</label>
                                    <select value={bankSelectInput} onChange={(e) => setBankSelectInput(e.target.value)}>
                                        <option value="HDFC Bank">HDFC Bank</option>
                                        <option value="State Bank of India">SBI</option>
                                        <option value="ICICI Bank">ICICI Bank</option>
                                        <option value="Axis Bank">Axis Bank</option>
                                    </select>
                                </div>
                            )}

                            {paymentMethod === 'cod' && (
                                <div className="method-form">
                                    <p className="cod-info">Pay cash or scan QR upon delivery to your address.</p>
                                </div>
                            )}

                            <button className="btn-pay-now" onClick={handleExecutePayment}>
                                <i className="fa-solid fa-lock"></i> Pay Now ₹{finalPayableAmount.toLocaleString('en-IN')}
                            </button>
                        </div>

                        {isProcessingPayment && (
                            <div className="payment-processing">
                                <div className="spinner"></div>
                                <h3>Processing Payment...</h3>
                                <p>Connecting to bank server. Please wait.</p>
                            </div>
                        )}

                        {isOtpStep && (
                            <div className="otp-screen">
                                <h3><i className="fa-solid fa-key"></i> Bank OTP Verification</h3>
                                <p>Enter 6-digit OTP sent to your registered mobile number:</p>
                                <input type="text" value={otpInputVal} onChange={(e) => setOtpInputVal(e.target.value)} />
                                <button className="btn-pay-now" onClick={handleExecutePayment}>Submit OTP & Authorize</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* RECEIPT / INVOICE MODAL */}
            {(receiptData || selectedInvoice) && (
                <div className="modal-backdrop" onClick={() => { setReceiptData(null); setSelectedInvoice(null); }}>
                    <div className="modal-content receipt-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => { setReceiptData(null); setSelectedInvoice(null); }}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        
                        <div className="receipt-header">
                            <div className="success-icon-wrap"><i className="fa-solid fa-circle-check"></i></div>
                            <h2>Order Invoice & Receipt</h2>
                        </div>

                        <div className="receipt-body">
                            {(() => {
                                const data = receiptData || selectedInvoice;
                                return (
                                    <div className="receipt-card">
                                        <div className="receipt-row">
                                            <span className="label">Order / Transaction ID:</span>
                                            <strong class="value highlight-txn">{data.transactionId || data.id}</strong>
                                        </div>
                                        <div className="receipt-row">
                                            <span className="label">Date & Time:</span>
                                            <span className="value">{data.timestamp}</span>
                                        </div>
                                        <div className="receipt-row">
                                            <span className="label">Payment Method:</span>
                                            <span className="value badge-pay">{data.method || data.paymentMethod}</span>
                                        </div>
                                        <hr />
                                        <h4>Purchased Items</h4>
                                        <div className="receipt-items-list">
                                            {data.items.map((item, idx) => (
                                                <div key={idx} className="receipt-item">
                                                    <span>{item.name} x {item.quantity}</span>
                                                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <hr />
                                        <div className="receipt-row total-receipt-row">
                                            <span>Total Paid:</span>
                                            <span className="total-paid">₹{(data.amountPaid || data.amount).toLocaleString('en-IN')}</span>
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>

                        <div className="receipt-footer">
                            <button className="btn-print" onClick={() => window.print()}><i className="fa-solid fa-print"></i> Print Invoice</button>
                            <button className="btn-primary" onClick={() => { setReceiptData(null); setSelectedInvoice(null); setActiveTab('orders'); }}>View My Orders</button>
                        </div>
                    </div>
                </div>
            )}

            <footer>
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2><i className="fa-solid fa-bag-shopping"></i> ShopEasy</h2>
                        <p>React 18 Single-Page Application with endless product streaming, coupon generator, and orders tracking.</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 ShopEasy Inc. All rights reserved. Built with React 18, HTML, CSS & JavaScript.</p>
                </div>
            </footer>
        </React.Fragment>
    );
}

// Render React 18 App
const container = document.getElementById('root');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
