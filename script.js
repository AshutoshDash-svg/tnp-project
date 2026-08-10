// ==============================================
// DOM ELEMENTS
// ==============================================
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const cartCount = document.getElementById("cartCount");
const darkBtn = document.getElementById("darkBtn");
const shopNow = document.getElementById("shopNow");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const activeSearchChip = document.getElementById("activeSearchChip");
const activeSearchQuery = document.getElementById("activeSearchQuery");
const removeSearchChip = document.getElementById("removeSearchChip");
const toastContainer = document.getElementById("toastContainer");

// Modal Elements
const productModal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");

// App State
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let searchDebounceTimeout = null;
let currentProducts = [];

// ==============================================
// INITIALIZATION
// ==============================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateCartCount();
    loadProducts();

    // Event Listeners
    if (searchInput) searchInput.addEventListener("input", handleSearchInput);
    if (clearSearchBtn) clearSearchBtn.addEventListener("click", clearSearch);
    if (categoryFilter) categoryFilter.addEventListener("change", loadProducts);
    if (sortPrice) sortPrice.addEventListener("change", loadProducts);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
    if (clearFilterBtn) clearFilterBtn.addEventListener("click", resetAllFilters);
    if (removeSearchChip) removeSearchChip.addEventListener("click", clearSearch);
    if (darkBtn) darkBtn.addEventListener("click", toggleDarkMode);
    if (shopNow) shopNow.addEventListener("click", scrollToCatalog);
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    if (productModal) {
        productModal.addEventListener("click", (e) => {
            if (e.target === productModal) closeModal();
        });
    }
});

// ==============================================
// FETCH & RENDER PRODUCTS
// ==============================================
async function loadProducts() {
    const query = searchInput ? searchInput.value.trim() : "";
    const category = categoryFilter ? categoryFilter.value : "all";
    const sort = sortPrice ? sortPrice.value : "default";

    if (clearSearchBtn) {
        clearSearchBtn.style.display = query.length > 0 ? "block" : "none";
    }

    if (activeSearchChip && activeSearchQuery) {
        if (query.length > 0) {
            activeSearchQuery.textContent = `"${query}"`;
            activeSearchChip.classList.remove("hidden");
        } else {
            activeSearchChip.classList.add("hidden");
        }
    }

    renderSkeletonLoaders();

    const response = await ProductAPI.searchProducts({ query, category, sort });
    currentProducts = response.products || [];

    renderProducts(currentProducts);
}

function handleSearchInput() {
    clearTimeout(searchDebounceTimeout);
    searchDebounceTimeout = setTimeout(() => {
        loadProducts();
    }, 300);
}

function clearSearch() {
    if (searchInput) searchInput.value = "";
    loadProducts();
}

function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    if (sortPrice) sortPrice.value = "default";
    loadProducts();
    showToast("Filters reset to default", "info");
}

// ==============================================
// RENDER HELPERS
// ==============================================
function renderSkeletonLoaders() {
    if (!productContainer) return;
    productContainer.innerHTML = Array(6).fill(0).map(() => `
        <div class="product-card skeleton-card">
            <div class="skeleton skeleton-img"></div>
            <div class="product-info">
                <div class="skeleton skeleton-text" style="width: 80%;"></div>
                <div class="skeleton skeleton-text" style="width: 40%;"></div>
                <div class="skeleton skeleton-btn"></div>
            </div>
        </div>
    `).join('');

    if (resultsCount) {
        resultsCount.textContent = "Searching products...";
    }
}

function renderProducts(productsList) {
    if (!productContainer) return;
    productContainer.innerHTML = "";

    if (resultsCount) {
        resultsCount.textContent = `Showing ${productsList.length} product${productsList.length !== 1 ? 's' : ''}`;
    }

    if (productsList.length === 0) {
        if (emptyState) emptyState.classList.remove("hidden");
        return;
    }

    if (emptyState) emptyState.classList.add("hidden");

    productsList.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        
        card.innerHTML = `
            <div class="card-image-wrap">
                <img src="${product.image}" id="cardImg-${product.id}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'">
                <span class="category-badge">${capitalize(product.category)}</span>
                ${product.discountPercentage ? `<span class="discount-tag">-${product.discountPercentage}%</span>` : ''}
            </div>

            <div class="product-info">
                <div class="rating-box">
                    ${renderStars(product.rating)}
                    <span class="rating-val">(${product.rating})</span>
                </div>

                <h3 class="product-title" onclick="openProductModal(${product.id})">${escapeHTML(product.name)}</h3>
                <p class="brand-name">${escapeHTML(product.brand)}</p>

                <div class="price-wrap">
                    <span class="price">₹${product.price.toLocaleString('en-IN')}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
                </div>

                <div class="card-actions">
                    <button class="btn-detail" onclick="openProductModal(${product.id})">
                        <i class="fa-solid fa-eye"></i> Details
                    </button>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        `;

        productContainer.appendChild(card);
    });
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let starsHTML = '';

    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += `<i class="fa-solid fa-star"></i>`;
        } else if (i === fullStars + 1 && hasHalf) {
            starsHTML += `<i class="fa-solid fa-star-half-stroke"></i>`;
        } else {
            starsHTML += `<i class="fa-regular fa-star"></i>`;
        }
    }
    return `<div class="stars">${starsHTML}</div>`;
}

// ==============================================
// PRODUCT MODAL & MULTI-IMAGE GALLERY
// ==============================================
function openProductModal(id) {
    const product = currentProducts.find(p => p.id === id) || (window.fallbackProducts || []).find(p => p.id === id);
    if (!product) return;

    const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];

    const galleryThumbnailsHTML = galleryImages.map((imgUrl, idx) => `
        <div class="thumb-box ${idx === 0 ? 'active' : ''}" onclick="switchModalMainImage('${imgUrl}', this)">
            <img src="${imgUrl}" alt="Product angle ${idx + 1}" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'">
        </div>
    `).join('');

    modalBody.innerHTML = `
        <div class="modal-grid">
            <div class="modal-gallery-col">
                <div class="modal-img-container">
                    <img id="modalMainImg" src="${galleryImages[0]}" alt="${product.name}">
                </div>

                ${galleryImages.length > 1 ? `
                    <div class="gallery-thumbs-strip">
                        ${galleryThumbnailsHTML}
                    </div>
                ` : ''}
            </div>

            <div class="modal-details">
                <span class="category-badge">${capitalize(product.category)}</span>
                <h2>${escapeHTML(product.name)}</h2>
                <p class="brand-name">Brand: <strong>${escapeHTML(product.brand)}</strong></p>
                
                <div class="rating-box margin-y">
                    ${renderStars(product.rating)}
                    <span class="rating-val">${product.rating} out of 5</span>
                </div>

                <div class="price-wrap margin-y">
                    <span class="price-lg">₹${product.price.toLocaleString('en-IN')}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
                    ${product.discountPercentage ? `<span class="discount-tag">Save ${product.discountPercentage}%</span>` : ''}
                </div>

                <p class="product-description">${escapeHTML(product.description)}</p>

                <div class="stock-status ${product.stock > 0 ? 'in-stock' : 'out-stock'}">
                    <i class="fa-solid ${product.stock > 0 ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                    ${product.stock > 0 ? `In Stock (${product.stock} items left)` : 'Out of Stock'}
                </div>

                <button class="btn-primary modal-add-btn" onclick="addToCart(${product.id}); closeModal();">
                    <i class="fa-solid fa-cart-plus"></i> Add To Shopping Cart
                </button>
            </div>
        </div>
    `;

    productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function switchModalMainImage(imgUrl, element) {
    const mainImg = document.getElementById("modalMainImg");
    if (mainImg) mainImg.src = imgUrl;

    const thumbs = document.querySelectorAll(".thumb-box");
    thumbs.forEach(t => t.classList.remove("active"));
    if (element) element.classList.add("active");
}

function closeModal() {
    if (productModal) productModal.classList.add("hidden");
    document.body.style.overflow = "auto";
}

// ==============================================
// CART MANAGEMENT
// ==============================================
function addToCart(id) {
    const product = currentProducts.find(item => item.id === id) || (window.fallbackProducts || []).find(item => item.id === id);
    if (!product) return;

    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice || product.price,
        category: product.category,
        image: product.image,
        brand: product.brand || 'ShopEasy'
    };

    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    showToast(`<strong>${escapeHTML(product.name)}</strong> added to cart!`, "success");
}

function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// ==============================================
// TOAST NOTIFICATIONS & THEME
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

function scrollToCatalog() {
    const target = document.getElementById("catalogSection");
    if (target) {
        target.scrollIntoView({ behavior: "smooth" });
    }
}

function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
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