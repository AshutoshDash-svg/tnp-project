// ==============================================
// DOM ELEMENTS & STATE
// ==============================================
const cartItemsContainer = document.getElementById("cartItems");
const totalItemsEl = document.getElementById("totalItems");
const subtotalPriceEl = document.getElementById("subtotalPrice");
const totalPriceEl = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCart");
const checkoutBtn = document.getElementById("checkoutBtn");
const darkBtn = document.getElementById("darkBtn");
const toastContainer = document.getElementById("toastContainer");

// Coupon Elements
const couponInput = document.getElementById("couponInput");
const applyCouponBtn = document.getElementById("applyCouponBtn");
const autoGenCouponBtn = document.getElementById("autoGenCouponBtn");
const couponStatus = document.getElementById("couponStatus");
const couponDiscountRow = document.getElementById("couponDiscountRow");
const appliedCouponName = document.getElementById("appliedCouponName");
const couponDiscountValue = document.getElementById("couponDiscountValue");

// Payment Modal Elements
const paymentModal = document.getElementById("paymentModal");
const closePaymentModal = document.getElementById("closePaymentModal");
const modalPayAmount = document.getElementById("modalPayAmount");
const payNowBtn = document.getElementById("payNowBtn");
const paymentProcessing = document.getElementById("paymentProcessing");
const otpScreen = document.getElementById("otpScreen");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");
const otpInput = document.getElementById("otpInput");

// Payment Form Tabs & Bodies
const paymentTabs = document.querySelectorAll(".payment-tab");
const upiForm = document.getElementById("upiForm");
const cardForm = document.getElementById("cardForm");
const netbankingForm = document.getElementById("netbankingForm");
const codForm = document.getElementById("codForm");

// Receipt Modal Elements
const receiptModal = document.getElementById("receiptModal");
const receiptBody = document.getElementById("receiptBody");

// Cart State
let rawCart = JSON.parse(localStorage.getItem("cart")) || [];
let activeCoupon = null;
let selectedPaymentMethod = "upi";

// ==============================================
// INITIALIZATION
// ==============================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    displayCart();

    if (clearCartBtn) clearCartBtn.addEventListener("click", handleClearCart);
    if (checkoutBtn) checkoutBtn.addEventListener("click", openPaymentModal);
    if (darkBtn) darkBtn.addEventListener("click", toggleDarkMode);
    
    // Coupon handlers
    if (applyCouponBtn) applyCouponBtn.addEventListener("click", handleApplyCoupon);
    if (autoGenCouponBtn) autoGenCouponBtn.addEventListener("click", handleAutoGenerateCoupon);

    // Payment Modal Handlers
    if (closePaymentModal) closePaymentModal.addEventListener("click", closePaymentGatewayModal);
    if (payNowBtn) payNowBtn.addEventListener("click", handlePayNow);
    if (verifyOtpBtn) verifyOtpBtn.addEventListener("click", handleVerifyOtpAndPay);

    // Tab switching
    paymentTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            paymentTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            selectedPaymentMethod = tab.getAttribute("data-method");
            switchPaymentForm(selectedPaymentMethod);
        });
    });
});

// ==============================================
// CART DISPLAY & CALCULATIONS
// ==============================================
function getGroupedCart() {
    const grouped = {};
    rawCart.forEach(item => {
        if (!item || !item.id) return;
        if (grouped[item.id]) {
            grouped[item.id].quantity += (item.quantity || 1);
        } else {
            grouped[item.id] = {
                ...item,
                quantity: item.quantity || 1
            };
        }
    });
    return Object.values(grouped);
}

function calculateSubtotal() {
    return getGroupedCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function displayCart() {
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";

    const groupedCart = getGroupedCart();
    const subtotal = calculateSubtotal();

    if (groupedCart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-card">
                <div class="empty-cart-icon"><i class="fa-solid fa-cart-flatbed font-50"></i></div>
                <h2>Your Cart is Currently Empty</h2>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <a href="index.html" class="btn-primary-lg">
                    <i class="fa-solid fa-bag-shopping"></i> Start Shopping Now
                </a>
            </div>
        `;

        if (totalItemsEl) totalItemsEl.textContent = "0";
        if (subtotalPriceEl) subtotalPriceEl.textContent = "₹0";
        if (totalPriceEl) totalPriceEl.textContent = "₹0";
        if (couponDiscountRow) couponDiscountRow.classList.add("hidden");
        return;
    }

    let totalItemCount = 0;

    groupedCart.forEach(product => {
        const itemTotal = product.price * product.quantity;
        totalItemCount += product.quantity;

        const cartCard = document.createElement("div");
        cartCard.className = "cart-item-card";

        cartCard.innerHTML = `
            <div class="cart-item-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'">
            </div>

            <div class="cart-item-info">
                <h3>${escapeHTML(product.name)}</h3>
                <p class="brand-text">${escapeHTML(product.brand || 'ShopEasy')}</p>
                <span class="unit-price">₹${product.price.toLocaleString('en-IN')} each</span>
            </div>

            <div class="quantity-control">
                <button class="qty-btn" onclick="decreaseQuantity(${product.id})" aria-label="Decrease quantity">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <span class="qty-val">${product.quantity}</span>
                <button class="qty-btn" onclick="increaseQuantity(${product.id})" aria-label="Increase quantity">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>

            <div class="cart-item-total">
                <span>₹${itemTotal.toLocaleString('en-IN')}</span>
            </div>

            <button class="remove-btn" onclick="removeItem(${product.id})" title="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;

        cartItemsContainer.appendChild(cartCard);
    });

    // Re-verify coupon against updated subtotal
    let discountAmount = 0;
    if (activeCoupon) {
        const result = CouponAPI.applyCoupon(activeCoupon.code, subtotal, groupedCart);
        if (result.success) {
            discountAmount = result.discountAmount;
            if (couponDiscountRow) {
                couponDiscountRow.classList.remove("hidden");
                appliedCouponName.textContent = activeCoupon.code;
                couponDiscountValue.textContent = `-₹${discountAmount.toLocaleString('en-IN')}`;
            }
        } else {
            activeCoupon = null;
            if (couponDiscountRow) couponDiscountRow.classList.add("hidden");
        }
    } else {
        if (couponDiscountRow) couponDiscountRow.classList.add("hidden");
    }

    const finalTotal = Math.max(0, subtotal - discountAmount);

    if (totalItemsEl) totalItemsEl.textContent = totalItemCount;
    if (subtotalPriceEl) subtotalPriceEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (totalPriceEl) totalPriceEl.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
}

// ==============================================
// COUPON HANDLERS
// ==============================================
function handleApplyCoupon() {
    const code = couponInput ? couponInput.value : '';
    const subtotal = calculateSubtotal();

    if (!code.trim()) {
        showCouponStatus("Please enter a coupon code", "error");
        return;
    }

    const result = CouponAPI.applyCoupon(code, subtotal, getGroupedCart());

    if (result.success) {
        activeCoupon = result.coupon;
        showCouponStatus(result.message, "success");
        displayCart();
    } else {
        activeCoupon = null;
        showCouponStatus(result.message, "error");
        displayCart();
    }
}

function handleAutoGenerateCoupon() {
    const subtotal = calculateSubtotal();
    if (subtotal === 0) {
        showToast("Add items to your cart first to generate custom coupons!", "warning");
        return;
    }

    const autoRes = CouponAPI.generateAutoCoupon(15, 35);
    if (couponInput) {
        couponInput.value = autoRes.code;
    }

    const result = CouponAPI.applyCoupon(autoRes.code, subtotal, getGroupedCart());
    if (result.success) {
        activeCoupon = result.coupon;
        showCouponStatus(autoRes.message, "success");
        showToast(`🎉 Auto Coupon "${autoRes.code}" generated & applied! Saved ${autoRes.discountValue}%`, "success");
        displayCart();
    }
}

function showCouponStatus(msg, type) {
    if (!couponStatus) return;
    couponStatus.className = `coupon-status ${type}`;
    couponStatus.textContent = msg;
    couponStatus.classList.remove("hidden");
}

// ==============================================
// QUANTITY & ITEM ACTIONS
// ==============================================
function increaseQuantity(id) {
    const item = rawCart.find(i => i.id === id);
    if (item) {
        rawCart.push({ ...item, quantity: 1 });
        saveAndRefresh();
    }
}

function decreaseQuantity(id) {
    const index = rawCart.findIndex(i => i.id === id);
    if (index !== -1) {
        rawCart.splice(index, 1);
        saveAndRefresh();
    }
}

function removeItem(id) {
    rawCart = rawCart.filter(item => item.id !== id);
    saveAndRefresh();
    showToast("Item removed from cart", "info");
}

function handleClearCart() {
    if (rawCart.length === 0) return;

    if (confirm("Are you sure you want to remove all items from your cart?")) {
        rawCart = [];
        activeCoupon = null;
        if (couponInput) couponInput.value = "";
        saveAndRefresh();
        showToast("Your cart has been cleared", "info");
    }
}

function saveAndRefresh() {
    localStorage.setItem("cart", JSON.stringify(rawCart));
    displayCart();
}

// ==============================================
// PAYMENT GATEWAY MODAL & ORDER PERSISTENCE
// ==============================================
function openPaymentModal() {
    if (rawCart.length === 0) {
        showToast("Your cart is empty! Add products first.", "warning");
        return;
    }

    const subtotal = calculateSubtotal();
    let discount = 0;
    if (activeCoupon) {
        const res = CouponAPI.applyCoupon(activeCoupon.code, subtotal, getGroupedCart());
        if (res.success) discount = res.discountAmount;
    }
    const finalAmount = Math.max(0, subtotal - discount);

    if (modalPayAmount) {
        modalPayAmount.textContent = `₹${finalAmount.toLocaleString('en-IN')}`;
    }

    if (paymentProcessing) paymentProcessing.classList.add("hidden");
    if (otpScreen) otpScreen.classList.add("hidden");
    if (paymentModal) paymentModal.classList.remove("hidden");
}

function closePaymentGatewayModal() {
    if (paymentModal) paymentModal.classList.add("hidden");
}

function switchPaymentForm(method) {
    upiForm.classList.add("hidden");
    cardForm.classList.add("hidden");
    netbankingForm.classList.add("hidden");
    codForm.classList.add("hidden");

    if (method === "upi") upiForm.classList.remove("hidden");
    if (method === "card") cardForm.classList.remove("hidden");
    if (method === "netbanking") netbankingForm.classList.remove("hidden");
    if (method === "cod") codForm.classList.remove("hidden");
}

async function handlePayNow() {
    const paymentDetails = {};

    if (selectedPaymentMethod === "upi") {
        paymentDetails.upiId = document.getElementById("upiId").value;
    } else if (selectedPaymentMethod === "card") {
        paymentDetails.cardNumber = document.getElementById("cardNumber").value;
        paymentDetails.expiry = document.getElementById("cardExpiry").value;
        paymentDetails.cvv = document.getElementById("cardCvv").value;
        
        if (otpScreen) {
            otpScreen.classList.remove("hidden");
            return;
        }
    } else if (selectedPaymentMethod === "netbanking") {
        paymentDetails.bank = document.getElementById("bankSelect").value;
    }

    executePaymentTransaction(paymentDetails);
}

function handleVerifyOtpAndPay() {
    const otp = otpInput ? otpInput.value : '';
    if (!otp || otp.length < 4) {
        showToast("Please enter a valid 6-digit OTP", "error");
        return;
    }
    if (otpScreen) otpScreen.classList.add("hidden");
    executePaymentTransaction({ cardNumber: '**** **** **** 7890' });
}

async function executePaymentTransaction(details) {
    if (paymentProcessing) paymentProcessing.classList.remove("hidden");

    const subtotal = calculateSubtotal();
    let discount = 0;
    if (activeCoupon) {
        const res = CouponAPI.applyCoupon(activeCoupon.code, subtotal, getGroupedCart());
        if (res.success) discount = res.discountAmount;
    }
    const finalAmount = Math.max(0, subtotal - discount);

    const paymentResponse = await PaymentAPI.processPayment({
        method: selectedPaymentMethod,
        details: details,
        amount: finalAmount,
        items: getGroupedCart(),
        coupon: activeCoupon
    });

    if (paymentProcessing) paymentProcessing.classList.add("hidden");

    if (paymentResponse.success) {
        // Save Order to Orders History API
        if (typeof OrdersAPI !== 'undefined') {
            OrdersAPI.saveOrder(paymentResponse);
        }

        closePaymentGatewayModal();
        renderReceiptModal(paymentResponse);

        // Clear cart
        rawCart = [];
        activeCoupon = null;
        localStorage.setItem("cart", JSON.stringify(rawCart));
        displayCart();
    } else {
        showToast(paymentResponse.message, "error");
    }
}

// ==============================================
// RECEIPT MODAL RENDER
// ==============================================
function renderReceiptModal(txn) {
    if (!receiptBody) return;

    const itemsHTML = txn.items.map(item => `
        <div class="receipt-item">
            <span class="item-title">${escapeHTML(item.name)} x ${item.quantity}</span>
            <span class="item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </div>
    `).join('');

    receiptBody.innerHTML = `
        <div class="receipt-card">
            <div class="receipt-row">
                <span class="label">Transaction ID:</span>
                <strong class="value highlight-txn">${txn.transactionId}</strong>
            </div>
            <div class="receipt-row">
                <span class="label">Date & Time:</span>
                <span class="value">${txn.timestamp}</span>
            </div>
            <div class="receipt-row">
                <span class="label">Payment Method:</span>
                <span class="value badge-pay">${txn.method}</span>
            </div>
            <div class="receipt-row">
                <span class="label">Est. Delivery Date:</span>
                <span class="value delivery-text"><i class="fa-solid fa-truck"></i> ${txn.estimatedDelivery}</span>
            </div>
            <hr>
            <h4>Items Purchased</h4>
            <div class="receipt-items-list">
                ${itemsHTML}
            </div>
            <hr>
            ${txn.appliedCoupon ? `
                <div class="receipt-row text-green">
                    <span>Applied Promo (${txn.appliedCoupon.code}):</span>
                    <span>Applied Discount (${txn.appliedCoupon.value}%)</span>
                </div>
            ` : ''}
            <div class="receipt-row total-receipt-row">
                <span>Total Amount Paid:</span>
                <span class="total-paid">₹${txn.amountPaid.toLocaleString('en-IN')}</span>
            </div>
        </div>
    `;

    if (receiptModal) receiptModal.classList.remove("hidden");
}

// ==============================================
// TOAST & THEME
// ==============================================
function showToast(message, type = "info") {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    toast.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("fade-out");
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        if (darkBtn) darkBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");

    if (darkBtn) {
        darkBtn.innerHTML = isDark ? `<i class="fa-solid fa-sun"></i>` : `<i class="fa-solid fa-moon"></i>`;
    }
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}