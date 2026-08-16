// Mock Product Database
const products = [
    { id: 1, title: "Sony WH-1000XM5 Headphones", category: "audio", price: 349.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 2, title: "Apple Watch Series 9", category: "wearables", price: 399.00, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 3, title: "JBL Charge 5 Speaker", category: "audio", price: 179.95, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
    { id: 4, title: "Logitech MX Master 3S", category: "accessories", price: 99.99, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500" },
    { id: 5, title: "Mechanical Keychron K2", category: "accessories", price: 89.90, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
    { id: 6, title: "Samsung Galaxy Watch 6", category: "wearables", price: 249.99, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500" }
];

let cart = [];

// DOM Elements
const productsContainer = document.getElementById("products-container");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const productCountText = document.getElementById("product-count-text");

const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const searchInput = document.getElementById("search-input");
const toast = document.getElementById("toast");

// Render Products
function renderProducts(items) {
    productCountText.textContent = `Showing ${items.length} items`;
    
    if (items.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No products found matching your search.</p>`;
        return;
    }

    productsContainer.innerHTML = items.map(product => `
        <div class="product-card">
            <div class="img-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-details">
                <div class="product-title">${product.title}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Category Filter
document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");

        const category = e.target.dataset.category;
        if (category === "all") {
            renderProducts(products);
        } else {
            renderProducts(products.filter(p => p.category === category));
        }
    });
});

// Live Search Filter
searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.title.toLowerCase().includes(query));
    renderProducts(filtered);
});

// Cart Logic
window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    showToast(`${product.title} added to cart!`);
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};

function updateCart() {
    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: var(--text-muted); margin-top: 40px;">Your cart is empty.</p>`;
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color: #ef4444; cursor:pointer;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Show Toast
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

// Cart Drawer Toggles
cartBtn.addEventListener("click", () => {
    cartDrawer.classList.add("open");
    overlay.classList.add("active");
});

closeCartBtn.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

function closeDrawer() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("active");
}

// Initial Call
renderProducts(products);