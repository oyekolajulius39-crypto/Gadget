// Elite Gadget Store - Main JavaScript

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Update cart count
    updateCartCount();
    updateWishlistCount();
    
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletter);
    }
    
    // Check login status
    checkLoginStatus();
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Search Functionality
function performSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        window.location.href = `shop.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

// Cart Management
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    showToast('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    
    // Reload cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCartItems();
    }
}

function updateCartQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart(cart);
        
        // Update cart page if on cart page
        if (window.location.pathname.includes('cart.html')) {
            loadCartItems();
        }
    }
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.querySelector('.cart-count');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
    }
}

function calculateCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Wishlist Management
function getWishlist() {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function addToWishlist(productId) {
    const wishlist = getWishlist();
    
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        saveWishlist(wishlist);
        showToast('Added to wishlist!', 'success');
    } else {
        showToast('Already in wishlist!', 'error');
    }
}

function removeFromWishlist(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(id => id !== productId);
    saveWishlist(wishlist);
    
    if (window.location.pathname.includes('wishlist.html')) {
        loadWishlist();
    }
}

function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.includes(productId);
}

function updateWishlistCount() {
    const wishlist = getWishlist();
    const wishlistBadge = document.querySelector('.wishlist-count');
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
    }
}

// Compare Management
function getCompare() {
    const compare = localStorage.getItem('compare');
    return compare ? JSON.parse(compare) : [];
}

function saveCompare(compare) {
    localStorage.setItem('compare', JSON.stringify(compare));
}

function addToCompare(productId) {
    const compare = getCompare();
    
    if (compare.length >= 3) {
        showToast('You can only compare 3 products!', 'error');
        return;
    }
    
    if (!compare.includes(productId)) {
        compare.push(productId);
        saveCompare(compare);
        showToast('Added to compare!', 'success');
    } else {
        showToast('Already in compare!', 'error');
    }
}

function removeFromCompare(productId) {
    let compare = getCompare();
    compare = compare.filter(id => id !== productId);
    saveCompare(compare);
    
    if (window.location.pathname.includes('compare.html')) {
        loadCompare();
    }
}

// Toast Notifications
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'success' ? '✓' : '✕'}</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// User Authentication
function checkLoginStatus() {
    const user = localStorage.getItem('user');
    const accountLink = document.querySelector('a[href="account.html"]');
    
    if (user && accountLink) {
        const userData = JSON.parse(user);
        accountLink.textContent = `Hi, ${userData.name}`;
    }
}

function login(email, password) {
    // Mock login - in real app, this would call an API
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        showToast('Login successful!', 'success');
        return true;
    } else {
        showToast('Invalid email or password!', 'error');
        return false;
    }
}

function signup(name, email, password) {
    // Mock signup - in real app, this would call an API
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('Email already exists!', 'error');
        return false;
    }
    
    const newUser = { name, email, password, orders: [] };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('user', JSON.stringify(newUser));
    showToast('Account created successfully!', 'success');
    return true;
}

function logout() {
    localStorage.removeItem('user');
    showToast('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'account.html';
    }, 1000);
}

function isLoggedIn() {
    return localStorage.getItem('user') !== null;
}

function getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// Orders Management
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderId = 'ORD' + Date.now();
    
    const order = {
        id: orderId,
        ...orderData,
        date: new Date().toISOString(),
        status: 'confirmed'
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Update user orders if logged in
    const user = getCurrentUser();
    if (user) {
        user.orders = user.orders || [];
        user.orders.push(orderId);
        localStorage.setItem('user', JSON.stringify(user));
        
        // Update in users array
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.email === user.email);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
    
    return orderId;
}

function getOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    return orders.find(order => order.id === orderId);
}

function getUserOrders() {
    const user = getCurrentUser();
    if (!user) return [];
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    return orders.filter(order => user.orders && user.orders.includes(order.id));
}

// Product Rendering
function renderProductCard(product) {
    const isWishlisted = isInWishlist(product.id);
    const badge = product.badge ? `<div class="product-badge ${product.badge.toLowerCase()}">${product.badge}</div>` : '';
    
    return `
        <div class="product-card">
            ${badge}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        ${isWishlisted ? '❤️' : '🤍'}
                    </button>
                    <button class="action-btn" onclick="window.location.href='product.html?id=${product.id}'" title="View Details">
                        👁️
                    </button>
                    <button class="action-btn" onclick="addToCompare(${product.id})" title="Add to Compare">
                        ⚖️
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span class="rating-text">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                    ${product.discountPercent ? `<span class="discount">-${product.discountPercent}%</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// Countdown Timer
function startCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;
    
    // Set countdown to 24 hours from now
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 24);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        if (distance < 0) {
            endTime.setHours(endTime.getHours() + 24);
            return;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Newsletter
function handleNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        showToast('Thanks for subscribing!', 'success');
        e.target.reset();
    }
}

// Apply Promo Code
function applyPromoCode(code) {
    const validCodes = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'WELCOME': 0.15
    };
    
    if (validCodes[code.toUpperCase()]) {
        showToast('Promo code applied!', 'success');
        return validCodes[code.toUpperCase()];
    } else {
        showToast('Invalid promo code!', 'error');
        return 0;
    }
}

// Utility Functions
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add scroll to top button
window.addEventListener('scroll', function() {
    const scrollBtn = document.querySelector('.scroll-top');
    if (scrollBtn) {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    }
});
