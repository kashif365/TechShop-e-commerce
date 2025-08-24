// Product data - exact same as Next.js version
const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 199.99,
    originalPrice: 249.99,
    category: "audio",
    image: "premium-wireless-headphones-black.png",
    description:
      "Premium wireless headphones with active noise cancellation, 40-hour battery life, and comfortable over-ear design. Perfect for music lovers and professionals.",
    rating: 4.8,
    reviews: 234,
    discount: 20,
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 299.99,
    originalPrice: 399.99,
    category: "wearables",
    image: "modern-smartwatch-black-sport-band.png",
    description:
      "Advanced smartwatch with fitness tracking, heart rate monitoring, GPS, waterproof design, and 7-day battery life.",
    rating: 4.7,
    reviews: 156,
    discount: 25,
  },
  {
    id: 3,
    name: "True Wireless Earbuds",
    price: 79.99,
    originalPrice: 99.99,
    category: "audio",
    image: "white-wireless-earbuds-charging-case.png",
    description:
      "True wireless earbuds with crystal clear audio, comfortable fit, active noise cancellation, and 32-hour total battery life with charging case.",
    rating: 4.6,
    reviews: 189,
    discount: 20,
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 89.99,
    originalPrice: 119.99,
    category: "audio",
    image: "portable-bluetooth-speaker-rgb-lights.png",
    description:
      "Portable Bluetooth speaker with 360° sound, waterproof design, RGB lighting, and 15-hour playback time.",
    rating: 4.5,
    reviews: 298,
    discount: 25,
  },
  {
    id: 5,
    name: "Gaming Mouse RGB",
    price: 69.99,
    originalPrice: 89.99,
    category: "gaming",
    image: "gaming-mouse-rgb-lighting-black.png",
    description:
      "High-precision gaming mouse with customizable RGB lighting, 12 programmable buttons, and ergonomic design for extended gaming sessions.",
    rating: 4.7,
    reviews: 145,
    discount: 22,
  },
  {
    id: 6,
    name: "Mechanical Gaming Keyboard",
    price: 129.99,
    originalPrice: 179.99,
    category: "gaming",
    image: "mechanical-gaming-keyboard-rgb-backlight.png",
    description:
      "Mechanical gaming keyboard with Cherry MX switches, per-key RGB backlighting, and durable aluminum frame.",
    rating: 4.8,
    reviews: 203,
    discount: 28,
  },
  {
    id: 7,
    name: "USB-C Hub Pro",
    price: 59.99,
    originalPrice: 79.99,
    category: "accessories",
    image: "usb-c-hub-multiple-ports-silver.png",
    description: "10-in-1 USB-C hub with 4K HDMI, USB 3.0, SD/microSD readers, Ethernet port, and 100W power delivery.",
    rating: 4.4,
    reviews: 167,
    discount: 25,
  },
  {
    id: 8,
    name: "External SSD 1TB",
    price: 149.99,
    originalPrice: 199.99,
    category: "electronics",
    image: "external-ssd-drive-compact-black.png",
    description:
      "1TB external SSD with read/write speeds up to 1,050MB/s, USB-C connectivity, compact and shock-resistant design.",
    rating: 4.9,
    reviews: 412,
    discount: 25,
  },
  {
    id: 9,
    name: "4K Action Camera",
    price: 249.99,
    originalPrice: 329.99,
    category: "electronics",
    image: "4k-action-camera-waterproof-black.png",
    description:
      "4K action camera with waterproof housing, electronic image stabilization, WiFi connectivity, and voice control.",
    rating: 4.6,
    reviews: 98,
    discount: 24,
  },
  {
    id: 10,
    name: "Wireless Charging Pad",
    price: 39.99,
    originalPrice: 49.99,
    category: "accessories",
    image: "wireless-charging-pad-led-indicator-black.png",
    description:
      "15W fast wireless charger with LED indicator, foreign object detection, and compatible with all Qi-enabled devices.",
    rating: 4.3,
    reviews: 276,
    discount: 20,
  },
  {
    id: 11,
    name: "Smartphone Pro Max",
    price: 899.99,
    originalPrice: 1099.99,
    category: "mobile",
    image: "modern-smartphone-black-premium-design.png",
    description:
      "Latest flagship smartphone with 6.7-inch OLED display, triple camera system, 5G connectivity, and all-day battery life.",
    rating: 4.7,
    reviews: 567,
    discount: 18,
  },
  {
    id: 12,
    name: "Gaming Headset Pro",
    price: 149.99,
    originalPrice: 199.99,
    category: "gaming",
    image: "gaming-headset-rgb-microphone-black.png",
    description:
      "Professional gaming headset with 7.1 surround sound, noise-cancelling microphone, RGB lighting, and comfortable memory foam.",
    rating: 4.7,
    reviews: 234,
    discount: 25,
  },
]

// Global variables
const cart = []
let filteredProducts = [...products]
let currentPage = "home"
let selectedProduct = null
const $ = window.$ // Declare the $ variable
const bootstrap = window.bootstrap // Declare the bootstrap variable

// Initialize the application
$(document).ready(() => {
  loadFeaturedProducts()
  loadProducts()
  updateCartCount()

  // Event listeners
  $("#category-filter").on("change", filterProducts)
  $("#sort-filter").on("change", sortProducts)
  $("#nav-search").on("input", debounce(performSearch, 300))
  $("#nav-search").on("keypress", (e) => {
    if (e.which === 13) {
      performSearch()
    }
  })
})

// Debounce function for search
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Show page function
function showPage(pageId) {
  // Hide all pages
  $(".page").removeClass("active")

  // Show selected page
  $(`#${pageId}-page`).addClass("active")

  currentPage = pageId

  // Special handling for certain pages
  if (pageId === "cart") {
    renderCart()
  } else if (pageId === "shop") {
    loadProducts()
  }
}

// Load featured products
function loadFeaturedProducts() {
  const featuredContainer = $("#featured-products")
  const featuredProducts = products.sort((a, b) => b.rating - a.rating).slice(0, 8)

  featuredContainer.empty()
  featuredProducts.forEach((product) => {
    const productCard = createProductCard(product)
    featuredContainer.append(productCard)
  })
}

// Load products in shop
function loadProducts() {
  const productsGrid = $("#products-grid")
  productsGrid.empty()

  if (filteredProducts.length === 0) {
    productsGrid.html(`
            <div class="col-12">
                <div class="empty-state">
                    <i class="bi bi-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                </div>
            </div>
        `)
    return
  }

  filteredProducts.forEach((product) => {
    const productCard = createProductCard(product)
    productsGrid.append(productCard)
  })
}

// Create product card HTML
function createProductCard(product) {
  const discountPercent = product.discount || 0
  const stars = renderStars(product.rating)

  return $(`
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="card product-card h-100">
                <div class="position-relative">
                    ${discountPercent > 0 ? `<div class="discount-badge">${discountPercent}% OFF</div>` : ""}
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="product-title">${product.name}</h5>
                    <div class="product-rating mb-2">
                        ${stars}
                        <span class="ms-1 small text-muted">(${product.reviews})</span>
                    </div>
                    <div class="mb-3">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="text-muted text-decoration-line-through ms-2">$${product.originalPrice.toFixed(2)}</span>` : ""}
                    </div>
                    <div class="mt-auto">
                        <div class="d-grid gap-2">
                            <button class="btn btn-outline-primary" onclick="viewProduct(${product.id})">
                                <i class="bi bi-eye me-2"></i>View Details
                            </button>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="bi bi-bag-plus me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `)
}

// Render stars
function renderStars(rating) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0
  let stars = ""

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="bi bi-star-fill text-warning"></i>'
  }

  if (hasHalfStar) {
    stars += '<i class="bi bi-star-half text-warning"></i>'
  }

  return stars
}

// Search functionality
function performSearch() {
  const searchTerm = $("#nav-search").val().toLowerCase().trim()
  const categoryFilter = $("#category-filter").val() || "all"

  filteredProducts = products.filter((product) => {
    const matchesSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)

    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  applySorting()

  if (currentPage !== "shop") {
    showPage("shop")
  } else {
    loadProducts()
  }
}

// Filter products
function filterProducts() {
  performSearch()
}

// Filter by category
function filterByCategory(category) {
  $("#category-filter").val(category)
  $("#nav-search").val("")
  showPage("shop")
  setTimeout(() => {
    performSearch()
  }, 100)
}

// Sort products
function sortProducts() {
  applySorting()
  loadProducts()
}

// Apply sorting
function applySorting() {
  const sortBy = $("#sort-filter").val() || "default"

  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "name":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
      break
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating)
      break
    default:
      // Keep original order
      break
  }
}

// View product details
function viewProduct(productId) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  selectedProduct = product
  const stars = renderStars(product.rating)
  const discountPercent = product.discount || 0

  const productDetailHtml = `
        <div class="col-lg-6">
            <div class="position-relative">
                ${discountPercent > 0 ? `<div class="discount-badge">${discountPercent}% OFF</div>` : ""}
                <img src="${product.image}" class="img-fluid rounded-3 w-100" alt="${product.name}" style="max-height: 500px; object-fit: cover;">
            </div>
        </div>
        <div class="col-lg-6">
            <h1 class="mb-3">${product.name}</h1>
            <div class="product-rating mb-3">
                ${stars}
                <span class="ms-2">${product.rating} (${product.reviews} reviews)</span>
            </div>
            <h2 class="product-price mb-4">$${product.price.toFixed(2)}</h2>
            ${product.originalPrice ? `<p class="text-muted mb-2">Original price: <span class="text-decoration-line-through">$${product.originalPrice.toFixed(2)}</span></p>` : ""}
            <p class="text-muted mb-4" style="font-size: 1.1rem; line-height: 1.7;">${product.description}</p>
            <div class="row align-items-center mb-4">
                <div class="col-auto">
                    <label class="form-label fw-semibold">Quantity:</label>
                </div>
                <div class="col-auto">
                    <input type="number" id="quantity" class="form-control quantity-input" value="1" min="1" max="10" style="width: 80px;">
                </div>
            </div>
            <div class="d-grid gap-2 d-md-flex">
                <button class="btn btn-primary btn-lg px-4" onclick="addToCartFromDetail()">
                    <i class="bi bi-bag-plus me-2"></i>Add to Cart
                </button>
                <button class="btn btn-outline-primary btn-lg px-4">
                    <i class="bi bi-heart me-2"></i>Wishlist
                </button>
            </div>
            <div class="mt-4 p-3 bg-light rounded-3">
                <div class="row g-2">
                    <div class="col-md-4">
                        <div class="d-flex align-items-center">
                            <i class="bi bi-truck text-primary me-2"></i>
                            <small class="text-muted">Free Shipping</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="d-flex align-items-center">
                            <i class="bi bi-arrow-clockwise text-primary me-2"></i>
                            <small class="text-muted">30-Day Returns</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="d-flex align-items-center">
                            <i class="bi bi-shield-check text-primary me-2"></i>
                            <small class="text-muted">2-Year Warranty</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `

  $("#product-detail-content").html(productDetailHtml)
  showPage("product-detail")
}

// Add to cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  const existingItem = cart.find((item) => item.product.id === productId)
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ product: product, quantity: 1 })
  }

  updateCartCount()
  showToast(`${product.name} added to cart!`, "success")
}

// Add to cart from detail page
function addToCartFromDetail() {
  if (!selectedProduct) return

  const quantity = Number.parseInt($("#quantity").val()) || 1
  const existingItem = cart.find((item) => item.product.id === selectedProduct.id)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ product: selectedProduct, quantity: quantity })
  }

  updateCartCount()
  showToast(`${quantity} ${selectedProduct.name}(s) added to cart!`, "success")
  $("#quantity").val(1)
}

// Update cart count
function updateCartCount() {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  $("#cart-count").text(cartCount)
}

// Render cart
function renderCart() {
  const cartItems = $("#cart-items")
  cartItems.empty()

  if (cart.length === 0) {
    cartItems.html(`
            <div class="empty-state">
                <i class="bi bi-bag"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started</p>
                <button class="btn btn-primary" onclick="showPage('shop')">Continue Shopping</button>
            </div>
        `)
    updateCartTotals(0, 0, 0)
    return
  }

  let subtotal = 0
  cart.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity
    subtotal += itemTotal

    const cartItem = $(`
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.product.image}" alt="${item.product.name}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-4">
                        <h6 class="mb-1">${item.product.name}</h6>
                        <p class="text-muted small mb-0">$${item.product.price.toFixed(2)} each</p>
                        <div class="product-rating small">
                            ${renderStars(item.product.rating)}
                            <span class="ms-1 text-muted">${item.product.rating}</span>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <input type="number" class="form-control quantity-input" value="${item.quantity}" min="1" max="99" onchange="updateCartItemQuantity(${index}, this.value)">
                    </div>
                    <div class="col-md-2">
                        <h6 class="mb-0 fw-bold">$${itemTotal.toFixed(2)}</h6>
                    </div>
                    <div class="col-md-2 text-end">
                        <button class="btn btn-outline-danger btn-sm" onclick="removeCartItem(${index})" title="Remove item">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `)

    cartItems.append(cartItem)
  })

  const tax = subtotal * 0.08 // 8% tax
  const shipping = subtotal > 50 ? 0 : 9.99 // Free shipping over $50
  const total = subtotal + tax + shipping

  updateCartTotals(subtotal, tax, shipping, total)
}

// Update cart totals
function updateCartTotals(subtotal, tax, shipping, total = null) {
  if (total === null) {
    total = subtotal + tax + shipping
  }

  $("#cart-subtotal").text(`$${subtotal.toFixed(2)}`)
  $("#cart-tax").text(`$${tax.toFixed(2)}`)

  if (shipping === 0) {
    $("#cart-shipping").html('<span class="text-success">Free</span>')
  } else {
    $("#cart-shipping").text(`$${shipping.toFixed(2)}`)
  }

  $("#cart-total").text(`$${total.toFixed(2)}`)
}

// Update cart item quantity
function updateCartItemQuantity(index, newQuantity) {
  newQuantity = Number.parseInt(newQuantity)
  if (newQuantity < 1) newQuantity = 1
  if (newQuantity > 99) newQuantity = 99

  cart[index].quantity = newQuantity
  renderCart()
  updateCartCount()
}

// Remove cart item
function removeCartItem(index) {
  const item = cart[index]
  cart.splice(index, 1)
  renderCart()
  updateCartCount()
  showToast(`${item.product.name} removed from cart`, "info")
}

// Show toast notification
function showToast(message, type = "info") {
  const toastContainer = $(".toast-container")
  const toastId = "toast-" + Date.now()

  const bgClass =
    {
      success: "bg-success",
      error: "bg-danger",
      warning: "bg-warning",
      info: "bg-primary",
    }[type] || "bg-primary"

  const iconClass =
    {
      success: "bi-check-circle",
      error: "bi-exclamation-triangle",
      warning: "bi-exclamation-triangle",
      info: "bi-info-circle",
    }[type] || "bi-info-circle"

  const toastHtml = `
        <div class="toast" id="${toastId}" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header ${bgClass} text-white">
                <i class="bi ${iconClass} me-2"></i>
                <strong class="me-auto">TechShop</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `

  toastContainer.append(toastHtml)

  const toastElement = new bootstrap.Toast(document.getElementById(toastId), {
    autohide: true,
    delay: 5000,
  })

  toastElement.show()

  // Remove toast element after it's hidden
  $(`#${toastId}`).on("hidden.bs.toast", function () {
    $(this).remove()
  })
}
