// Product Data
const products = [
  {
    id: 1,
    title: "Samsung Galaxy S23 Ultra (Phantom Black, 256GB)",
    price: 89999,
    originalPrice: 124999,
    discount: 28,
    rating: 4.6,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/u/a/l/-original-imagzm8qrfdmhy8z.jpeg?q=70",
  },
  {
    id: 2,
    title: "iPhone 14 Pro Max (Deep Purple, 256GB)",
    price: 129900,
    originalPrice: 149900,
    discount: 13,
    rating: 4.8,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/6/x/j/-original-imaghxejqvpwfqh2.jpeg?q=70",
  },
  {
    id: 3,
    title: "OnePlus 11 5G (Titan Black, 128GB)",
    price: 56999,
    originalPrice: 61999,
    discount: 8,
    rating: 4.5,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/screen-guard/edge-to-edge-tempered-glass/p/n/8/uv-glass-1plus-11-5g-s3-snmart-original-imah39bvkby8vjeh.jpeg?q=70",
  },
  {
    id: 4,
    title: "Google Pixel 7 Pro (Obsidian, 128GB)",
    price: 67999,
    originalPrice: 84999,
    discount: 20,
    rating: 4.4,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/t/j/e/-original-imahfjsfygfnyush.jpeg?q=70",
  },
  {
    id: 5,
    title: "Xiaomi 13 Pro (Ceramic White, 256GB)",
    price: 79999,
    originalPrice: 89999,
    discount: 11,
    rating: 4.6,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/v/h/q/13-pro-2210132g-xiaomi-original-imagzbgp2nqtyvsw.jpeg?q=70",
  },
  {
    id: 6,
    title: "Vivo X90 Pro (Legendary Black, 256GB)",
    price: 84999,
    originalPrice: 89999,
    discount: 6,
    rating: 4.5,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/1/m/r/x90-pro-v2219-vivo-original-imagzzrqg2zbjfas.jpeg?q=70",
  },
  {
    id: 7,
    title: "Realme GT 3 (Pulse White, 256GB)",
    price: 49999,
    originalPrice: 54999,
    discount: 9,
    rating: 4.3,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/s/r/c/-original-imaghyc7gkgg6qzf.jpeg?q=70",
  },
  {
    id: 8,
    title: "Nothing Phone 2 (Dark Gray, 256GB)",
    price: 44999,
    originalPrice: 49999,
    discount: 10,
    rating: 4.4,
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/u/m/b/-original-imagrdefbw6bhbjr.jpeg?q=70",
  },
]

// Cart Array (will be synced with localStorage)
let cart = []

// DOM Elements
const productsGrid = document.getElementById("productsGrid")
const cartIcon = document.getElementById("cartIcon")
const cartSidebar = document.getElementById("cartSidebar")
const cartOverlay = document.getElementById("cartOverlay")
const closeCart = document.getElementById("closeCart")
const cartItems = document.getElementById("cartItems")
const cartCount = document.getElementById("cartCount")
const totalPrice = document.getElementById("totalPrice")
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const navMenu = document.getElementById("navMenu")

// Initialize the app
function init() {
  loadCartFromStorage()
  renderProducts()
  updateCartUI()
  initSlider()
  setupEventListeners()
}

// Render Products
function renderProducts() {
  productsGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                <i class="fas fa-star"></i>
                <span>${product.rating}</span>
            </div>
            <div class="product-price">
                <span class="current-price">₹${formatPrice(product.price)}</span>
                <span class="original-price">₹${formatPrice(product.originalPrice)}</span>
                <span class="discount">${product.discount}% off</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `,
    )
    .join("")
}

// Format Price with Commas
function formatPrice(price) {
  return price.toLocaleString("en-IN")
}

// Add to Cart Function
function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({
      ...product,
      quantity: 1,
    })
  }

  saveCartToStorage()
  updateCartUI()
  showCartSidebar()

  // Add animation feedback
  const btn = event.target.closest(".add-to-cart-btn")
  btn.innerHTML = '<i class="fas fa-check"></i> Added!'
  btn.style.backgroundColor = "#26a541"

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart'
    btn.style.backgroundColor = "#ff9f00"
  }, 1500)
}

// Update Cart Quantity
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId)

  if (item) {
    item.quantity += change

    if (item.quantity <= 0) {
      removeFromCart(productId)
    } else {
      saveCartToStorage()
      updateCartUI()
    }
  }
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  saveCartToStorage()
  updateCartUI()
}

// Update Cart UI
function updateCartUI() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.textContent = totalItems
  cartCount.style.display = totalItems > 0 ? "flex" : "none"

  // Render cart items
  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-price">₹${formatPrice(item.price)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  }

  // Update total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  totalPrice.textContent = `₹${formatPrice(total)}`
}

// Cart Sidebar Functions
function showCartSidebar() {
  cartSidebar.classList.add("active")
  cartOverlay.classList.add("active")
  document.body.style.overflow = "hidden"
}

function hideCartSidebar() {
  cartSidebar.classList.remove("active")
  cartOverlay.classList.remove("active")
  document.body.style.overflow = "auto"
}

// LocalStorage Functions
function saveCartToStorage() {
  localStorage.setItem("flipkartCart", JSON.stringify(cart))
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem("flipkartCart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
  }
}

// Banner Slider
let currentSlide = 0
let slideInterval

function initSlider() {
  const slides = document.querySelectorAll(".slide")
  const dotsContainer = document.getElementById("sliderDots")

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement("div")
    dot.className = `dot ${index === 0 ? "active" : ""}`
    dot.onclick = () => goToSlide(index)
    dotsContainer.appendChild(dot)
  })

  // Auto slide
  startAutoSlide()
}

function showSlide(index) {
  const slides = document.querySelectorAll(".slide")
  const dots = document.querySelectorAll(".dot")

  // Remove active class from all slides and dots
  slides.forEach((slide) => slide.classList.remove("active"))
  dots.forEach((dot) => dot.classList.remove("active"))

  // Handle wrap around
  if (index >= slides.length) currentSlide = 0
  if (index < 0) currentSlide = slides.length - 1

  // Add active class to current slide and dot
  slides[currentSlide].classList.add("active")
  dots[currentSlide].classList.add("active")
}

function nextSlide() {
  currentSlide++
  showSlide(currentSlide)
}

function prevSlide() {
  currentSlide--
  showSlide(currentSlide)
}

function goToSlide(index) {
  currentSlide = index
  showSlide(currentSlide)
  resetAutoSlide()
}

function startAutoSlide() {
  slideInterval = setInterval(nextSlide, 4000)
}

function resetAutoSlide() {
  clearInterval(slideInterval)
  startAutoSlide()
}

// Setup Event Listeners
function setupEventListeners() {
  // Cart sidebar
  cartIcon.addEventListener("click", showCartSidebar)
  closeCart.addEventListener("click", hideCartSidebar)
  cartOverlay.addEventListener("click", hideCartSidebar)

  // Slider controls
  document.getElementById("nextBtn").addEventListener("click", () => {
    nextSlide()
    resetAutoSlide()
  })

  document.getElementById("prevBtn").addEventListener("click", () => {
    prevSlide()
    resetAutoSlide()
  })

  // Mobile menu toggle
  mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active")
  })

  // Mobile dropdown toggle
  document.querySelectorAll(".dropdown > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault()
        const dropdown = link.parentElement
        dropdown.classList.toggle("active")
      }
    })
  })

  // Search functionality
  const searchInput = document.getElementById("searchInput")
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase()
    filterProducts(searchTerm)
  })
}

// Filter Products by Search
function filterProducts(searchTerm) {
  const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(searchTerm))

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <i class="fas fa-search" style="font-size: 60px; color: #878787; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #878787;">No products found</p>
            </div>
        `
  } else {
    productsGrid.innerHTML = filteredProducts
      .map(
        (product) => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <i class="fas fa-star"></i>
                    <span>${product.rating}</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${formatPrice(product.price)}</span>
                    <span class="original-price">₹${formatPrice(product.originalPrice)}</span>
                    <span class="discount">${product.discount}% off</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `,
      )
      .join("")
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init)
