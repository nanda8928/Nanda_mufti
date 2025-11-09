// Data produk Boxy
const products = [
    {
        id: 1,
        name: "Boxy Classic Black",
        price: 149000,
        category: "pria",
        image: "boxy-black",
        description: "Kaos klasik dengan potongan regular fit, cocok untuk segala aktivitas.",
        featured: true,
        badge: "Terbaru"
    },
    {
        id: 2,
        name: "Boxy Essential White",
        price: 149000,
        category: "pria", 
        image: "boxy-white",
        description: "Kaos putih essential yang mudah dipadukan dengan berbagai outfit.",
        featured: true,
        badge: null
    },
    {
        id: 3,
        name: "Boxy Oversized Gray", 
        price: 169000,
        category: "wanita",
        image: "boxy-gray",
        description: "Kaos oversized dengan bahan yang lembut dan nyaman.",
        featured: true,
        badge: null
    },
    {
        id: 4,
        name: "Boxy Pocket Tee",
        price: 159000,
        category: "pria",
        image: "boxy-pocket", 
        description: "Kaos dengan saku depan untuk gaya yang lebih casual.",
        featured: false,
        badge: "Bestseller"
    },
    {
        id: 5,
        name: "Boxy V-Neck White",
        price: 149000,
        category: "wanita",
        image: "boxy-vneck",
        description: "Kaos dengan neckline V untuk tampilan yang lebih feminine.",
        featured: false,
        badge: null
    },
    {
        id: 6,
        name: "Boxy Long Sleeve",
        price: 199000,
        category: "oversized",
        image: "boxy-longsleeve",
        description: "Kaos lengan panjang dengan potongan oversized yang trendy.",
        featured: false,
        badge: null
    },
    {
        id: 7,
        name: "Boxy Monochrome Edition",
        price: 189000,
        originalPrice: 229000,
        category: "limited",
        image: "boxy-monochrome",
        description: "Edisi khusus monokrom dengan detail khusus dan limited stock.",
        featured: false,
        badge: "Edisi Terbatas"
    },
    {
        id: 8,
        name: "Boxy Drop Shoulder",
        price: 179000,
        category: "oversized",
        image: "boxy-drop-shoulder",
        description: "Kaos dengan desain drop shoulder untuk gaya yang lebih relaxed.",
        featured: false,
        badge: null
    }
];

// Fungsi untuk memformat harga
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Fungsi untuk render produk
function renderProducts(productsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        let priceHTML = `<p class="product-price">${formatPrice(product.price)}</p>`;
        if (product.originalPrice) {
            priceHTML = `<p class="product-price"><span class="old-price">${formatPrice(product.originalPrice)}</span> ${formatPrice(product.price)}</p>`;
        }

        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<div class="product-badge">${product.badge}</div>`;
        }

        productCard.innerHTML = `
            ${badgeHTML}
            <div class="product-img">${product.image}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                ${priceHTML}
                <div class="product-sizes">
                    <div class="size-option">S</div>
                    <div class="size-option">M</div>
                    <div class="size-option selected">L</div>
                    <div class="size-option">XL</div>
                </div>
                <button class="btn add-to-cart" data-id="${product.id}">Tambah ke Keranjang</button>
            </div>
        `;
        
        container.appendChild(productCard);
    });

    // Setup event listeners untuk size selection
    setupSizeSelection();
    
    // Setup event listeners untuk add to cart
    setupAddToCart();
}

// Fungsi untuk load produk featured
function loadFeaturedProducts() {
    const featuredProducts = products.filter(product => product.featured);
    renderProducts(featuredProducts, 'featuredProducts');
}

// Fungsi untuk load semua produk
function loadAllProducts() {
    renderProducts(products, 'collectionGrid');
}

// Fungsi untuk setup filter koleksi
function setupCollectionFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class dari semua button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class ke button yang diklik
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
        });
    });

    // Setup sort functionality
    const sortSelect = document.getElementById('sortProducts');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
}

// Fungsi untuk filter produk
function filterProducts(filter) {
    let filteredProducts = products;
    
    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.category === filter);
    }
    
    renderProducts(filteredProducts, 'collectionGrid');
}

// Fungsi untuk sort produk
function sortProducts(sortBy) {
    let sortedProducts = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            // Asumsi produk dengan ID lebih tinggi adalah yang lebih baru
            sortedProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            // Default sort by ID
            sortedProducts.sort((a, b) => a.id - b.id);
    }
    
    renderProducts(sortedProducts, 'collectionGrid');
}

// Fungsi untuk setup size selection
function setupSizeSelection() {
    document.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', function() {
            const parent = this.closest('.product-sizes');
            parent.querySelectorAll('.size-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });
}

// Fungsi untuk setup add to cart
function setupAddToCart() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Fungsi untuk menambah ke keranjang (sederhana)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Get current cart from localStorage or initialize empty array
    let cart = JSON.parse(localStorage.getItem('boxyCart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            size: 'L' // Default size
        });
    }
    
    // Save back to localStorage
    localStorage.setItem('boxyCart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    alert(`${product.name} telah ditambahkan ke keranjang!`);
}

// Fungsi untuk update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('boxyCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.querySelectorAll('.cart-count').forEach(count => {
        count.textContent = totalItems;
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Load featured products on homepage
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }
    
    // Setup collection filters on collection page
    if (document.getElementById('collectionGrid')) {
        setupCollectionFilters();
    }
});