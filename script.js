const products = [
    { 
        id: 1, 
        name: "Wireless Pro Active Noise Cancelling Headphones", 
        category: "Audio",
        price: 24999, 
        rating: 4.4,
        description: "Immersive sound with high-res audio, 40h playtime, and memory foam comfort.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    { 
        id: 2, 
        name: "Smart Fitness & Health Tracking Watch", 
        category: "Wearables",
        price: 15999, 
        rating: 4.2,
        description: "All-day heart rate tracking, built-in GPS, AMOLED display, and 5ATM water resistance.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    { 
        id: 3, 
        name: "Ultra HD 4K Waterproof Action Camera", 
        category: "Audio",
        price: 28999, 
        rating: 4.6,
        description: "Capture crystal clear videos with advanced stabilization and dual touch screens.",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"
    },
    { 
        id: 4, 
        name: "Ergonomic Mechanical RGB Keyboard", 
        category: "Accessories",
        price: 8999, 
        rating: 4.7,
        description: "Enhance your typing speed and gaming performance with custom responsive switches.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    { 
        id: 5, 
        name: "Ultra-Slim Wireless Gaming Mouse", 
        category: "Accessories",
        price: 4499, 
        rating: 4.5,
        description: "High-precision optical sensor with ultra-low latency wireless connection capability.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500"
    },
    { 
        id: 6, 
        name: "Portable Bluetooth Megabass Speaker", 
        category: "Audio",
        price: 6999, 
        rating: 4.3,
        description: "Powerful punchy bass, rugged waterproof casing, and 20 hours of non-stop music.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    },
    { 
        id: 7, 
        name: "Type-C Fast Charging Power Bank 20000mAh", 
        category: "Accessories",
        price: 3299, 
        rating: 4.6,
        description: "Pocket-sized high capacity power bank supporting dual device quick charging output.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500"
    },
    { 
        id: 8, 
        name: "True Wireless Earbuds with ANC", 
        category: "Audio",
        price: 4999, 
        rating: 4.4,
        description: "Crystal clear call clarity, touch controls, and compact charging case support.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500"
    }
];

let cartCount = 0;

function displayProducts(filteredProducts = products) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    if (filteredProducts.length === 0) {
        productList.innerHTML = `<p class="text-center text-muted mt-4">No matching products found.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        productList.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm border-0 product-card-clickable" onclick="openProductModal(${product.id})">
                    <div class="product-img-container">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title fw-bold text-dark">${product.name}</h6>
                        <div class="mb-2">
                            <span class="badge-rating"><i class="fa-solid fa-star"></i> ${product.rating}</span>
                        </div>
                        <p class="card-text text-muted small flex-grow-1">${product.description}</p>
                        <div class="price mb-3">₹${product.price.toLocaleString('en-IN')}</div>
                        <button onclick="event.stopPropagation(); addToCart(${product.id})" class="btn btn-dark w-100 fw-bold shadow-sm">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById("modal-title").innerText = product.name;
    document.getElementById("modal-desc").innerText = product.description;
    document.getElementById("modal-rating").innerHTML = `<i class="fa-solid fa-star"></i> ${product.rating}`;
    document.getElementById("modal-price").innerText = `₹${product.price.toLocaleString('en-IN')}`;
    document.getElementById("modal-product-img").src = product.image;

    document.getElementById("modal-add-btn").onclick = () => {
        addToCart(product.id);
    };

    const modalEl = document.getElementById('productModal');
    const modalInstance = new bootstrap.Modal(modalEl);
    modalInstance.show();
}

function addToCart(productId) {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    const product = products.find(p => p.id === productId);
    alert(`Added "${product.name}" to your cart!`);
}

function getCurrentFilteredProducts() {
    const searchText = document.getElementById("search-input").value.toLowerCase();
    const activeRadio = document.querySelector('input[name="categoryFilter"]:checked');
    const category = activeRadio ? activeRadio.value : 'all';

    return products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchText) || p.description.toLowerCase().includes(searchText);
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });
}

document.getElementById("search-input").addEventListener("input", () => {
    displayProducts(getCurrentFilteredProducts());
});

document.querySelectorAll('input[name="categoryFilter"]').forEach(radio => {
    radio.addEventListener("change", () => {
        displayProducts(getCurrentFilteredProducts());
    });
});

window.onload = () => displayProducts();