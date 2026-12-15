let modalProductName = "";
let modalProductPrice = 0;
let modalProductQuantity = 1;
// Load previously saved cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let selectedCategory = "all";
// Load previously saved wishlist data
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Convert old wishlist entries into product objects
function migrateWishlist() {
    let cards = document.querySelectorAll(".card");

    wishlist = wishlist.map(function(item) {
        if (typeof item === "object") return item;

        let matchedCard = Array.from(cards).find(function(card) {
            return card.querySelector("h3")?.innerText === item;
        });

        if (!matchedCard) return item;

        let image = matchedCard.querySelector("img").src;
        let priceText = matchedCard.querySelector("p").innerText;
        let price = Number(priceText.replace(/[^0-9.]/g, ""));

        return { name: item, image: image, price: price };
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}


function addToCart(name, price) {

    let existingProduct = cart.find(function(product) {
        return product.name === name;
    });

    if (existingProduct) {

        existingProduct.quantity = (existingProduct.quantity || 1) + 1;

    } else {

        let discountedPrice = price * 0.90;

        let product = {
            name: name,
            originalPrice: price,
            price: discountedPrice,
            quantity: 1
        };

        cart.push(product);
    }

    updateCart();
}

function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");
    let total = document.getElementById("total");
    let orderSummary = document.getElementById("order-summary");

    let sum = 0;
let totalQuantity = 0;
let totalSavings = 0;

    cart.forEach(function(product) {
        let quantity = product.quantity || 1;

        sum += Number(product.price) * quantity;

totalQuantity += quantity;

let originalPrice = Number(
    product.originalPrice || product.price
);

totalSavings +=
    (originalPrice - Number(product.price)) * quantity;
    if (total) {
    total.innerText = "₹" + sum.toFixed(2);
}
let savings = document.getElementById("savings");

if (savings) {
    savings.innerText = "₹" + totalSavings.toFixed(2);
}

    });

    // Update cart count
    if (cartCount) {
        cartCount.innerText = totalQuantity;
    }

    // Update total price
    if (total) {
        total.innerText = "₹" + sum.toFixed(2);
    }

    // Update cart items
    if (cartItems) {

        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerText = "Your cart is empty.";
        } else {

            cart.forEach(function(product, index) {

                let quantity = product.quantity || 1;
                let itemTotal = Number(product.price) * quantity;

                cartItems.innerHTML += `
                    <div class="cart-product">
                        <h3>${product.name}</h3>

                        <p>Price: ₹${Number(product.price).toFixed(2)}</p>

                        <div class="quantity-controls">
                            <button onclick="decreaseQuantity(${index})">−</button>

                            <span>${quantity}</span>

                            <button onclick="increaseQuantity(${index})">+</button>
                        </div>

                        <p>Subtotal: ₹${itemTotal.toFixed(2)}</p>

                        <button onclick="removeItem(${index})">
                            Remove
                        </button>
                    </div>
                `;

            });
        }
    }

    if (orderSummary) {
        orderSummary.innerText = "Total Items: " + totalQuantity;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
}

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// Display saved cart when website opens
updateCart();


function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let totalAmount = 0;
    let totalSavings = 0;
    let totalItems = 0;

    cart.forEach(function(product) {

        let quantity = product.quantity || 1;

        totalAmount += Number(product.price) * quantity;

        let originalPrice = Number(
            product.originalPrice || product.price
        );

        totalSavings +=
            (originalPrice - Number(product.price)) * quantity;

        totalItems += quantity;

    });

    let confirmOrder = confirm(
        "ORDER SUMMARY\n\n" +
        "Total Items: " + totalItems + "\n" +
        "Total Amount: ₹" + totalAmount.toFixed(2) + "\n" +
        "You Saved: ₹" + totalSavings.toFixed(2) + "\n\n" +
        "Are you sure you want to place your order?"
    );

   
if (confirmOrder) {

    let successSection = document.getElementById("order-success");

    if (successSection) {
        successSection.style.display = "block";
    }

    let cartItems = document.getElementById("cart-items");
    let cartSummary = document.querySelector(".cart-summary");
    let cartHero = document.querySelector(".cart-hero");

    if (cartItems) cartItems.style.display = "none";
    if (cartSummary) cartSummary.style.display = "none";
    if (cartHero) cartHero.style.display = "none";

    cart = [];

    updateCart();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
}

// Increase product quantity
function increaseQuantity(index) {

    cart[index].quantity = (cart[index].quantity || 1) + 1;

    updateCart();
}
// Decrease product quantity
function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart[index].quantity = 1;

    }

    updateCart();
}
// Apply search and category filters
function applyFilters() {

    let searchBox = document.getElementById("search");

    let searchValue = searchBox
        ? searchBox.value.toLowerCase().trim()
        : "";

    let products = document.querySelectorAll(".card");

    products.forEach(function(product) {

        let nameElement = product.querySelector("h3");

        if (!nameElement) return;

        let productName = nameElement.innerText.toLowerCase();

        let productCategory = (
            product.dataset.category || ""
        ).toLowerCase();

        let matchesSearch = productName.includes(searchValue);

        let matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        product.style.display =
            matchesSearch && matchesCategory ? "" : "none";

    });
}

// Search function
function searchProducts() {
    applyFilters();
}

// Category function
function filterCategory(category) {

    selectedCategory = category;

    let buttons = document.querySelectorAll(
        ".category-buttons button"
    );

    buttons.forEach(function(button) {

        let buttonCategory = button.getAttribute("onclick");

        button.classList.toggle(
            "active",
            buttonCategory.includes("'" + category + "'")
        );

    });

    applyFilters();
}

// Open Product Details Popup
function viewDetails(name, price, description, image) {

    document.getElementById("detail-name").innerText = name;

    document.getElementById("detail-price").innerText =
        "Price: ₹" + price;

// Calculate 10% discount
let discount = price * 0.10;

let discountedPrice = price - discount;

// Display original price
document.getElementById("original-price").innerText =
    "Original Price: ₹" + price;

// Display discounted price
document.getElementById("discounted-price").innerText =
    "Discounted Price: ₹" + discountedPrice.toFixed(2);


document.getElementById("quantity-total").innerText =
    "Total: ₹" + price;

    document.getElementById("detail-description").innerText =
        description;

    document.getElementById("detail-image").src = image;

   
document.getElementById("detail-cart-button").onclick =
    function() {

        let quantity = parseInt(
            document.getElementById("detail-quantity").value
        );

        if (quantity < 1 || quantity > 10 || isNaN(quantity)) {
            alert("Please enter a quantity between 1 and 10.");
            return;
        }

      
for (let i = 0; i < quantity; i++) {
    addToCart(name, price);
}
closeDetails();
};


document.getElementById("detail-quantity").value = 1;
    document.getElementById("product-modal").style.display = "flex";
}

// Close Product Details Popup
function closeDetails() {
    document.getElementById("product-modal").style.display = "none";
}

// Close popup when clicking outside the content
window.onclick = function(event) {
    let modal = document.getElementById("product-modal");

    if (event.target === modal) {
        closeDetails();
    }
};

// Close popup when pressing Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeDetails();
    }
});


function changeQuantity(change) {
    let quantityInput = document.getElementById("detail-quantity");

    let quantity = parseInt(quantityInput.value);

    quantity = quantity + change;

    if (quantity >= 1 && quantity <= 10) {
        quantityInput.value = quantity;

        let priceText = document.getElementById("detail-price").innerText;

        let price = parseFloat(priceText.replace("Price: ₹", ""));
let discountedPrice = price * 0.90;

        document.getElementById("quantity-total").innerText =
    "Total: ₹" + (discountedPrice * quantity).toFixed(2);
    }
}

// Clear all products from cart 
function clearCart() {

   if (cart.length === 0) {

    cartItems.innerHTML = `
        <div class="empty-cart">
            <div class="empty-cart-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <a href="products.html" class="shop-now-btn">
                Explore Products
            </a>
        </div>
    `;

}

    let confirmClear = confirm("Are you sure you want to clear your cart?");

    if (confirmClear) {
        cart = [];
        updateCart();

        alert("Your cart has been cleared successfully!");
    }
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function subscribeNewsletter() {
    let email = document.getElementById("newsletter-email").value;

    if (email === "") {
        alert("Please enter your email address!");
    } else {
        alert("Thank you for subscribing!");
        document.getElementById("newsletter-email").value = "";
    }
}

window.addEventListener("load", function() {

    let loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }

});

function toggleWishlist(button, name) {

    let card = button.closest(".card");

    let image = card.querySelector("img").src;

    let priceText = card.querySelector("p").innerText;

    let price = Number(priceText.replace(/[^0-9.]/g, ""));

    let existing = wishlist.find(function(item) {
        return typeof item === "object" && item.name === name;
    });

    if (existing) {

        wishlist = wishlist.filter(function(item) {
            return typeof item === "object" && item.name !== name;
        });

        button.innerText = "♡";
        button.classList.remove("active");

    } else {

        wishlist.push({
            name: name,
            image: image,
            price: price
        });

        button.innerText = "♥";
        button.classList.add("active");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlist();
}

function updateWishlist() {

    let wishlistItems = document.getElementById("wishlist-items");

    if (!wishlistItems) return;
    // Update wishlist badge on all pages
let savedCount = wishlist.filter(function(product) {
    return typeof product === "object";
}).length;

document.querySelectorAll(".nav-wishlist-count").forEach(function(badge) {
    badge.innerText = savedCount;
});
// Update live wishlist counter
let wishlistCount = document.getElementById("wishlist-count");

if (wishlistCount) {
    wishlistCount.innerText = wishlist.filter(function(product) {
        return typeof product === "object";
    }).length;
}
// Update navigation wishlist badge
let navWishlistCount = document.getElementById("nav-wishlist-count");

if (navWishlistCount) {
    navWishlistCount.innerText = wishlist.filter(function(product) {
        return typeof product === "object";
    }).length;
}
    wishlistItems.innerHTML = "";

   if (wishlist.length === 0) {

    wishlistItems.innerHTML = `
        <div class="empty-wishlist">

            <div class="empty-heart">♡</div>

            <h3>Your Wishlist is Waiting!</h3>

            <p>You haven't saved anything yet.</p>

            <p>Discover something you love and keep it here.</p>

            <a href="products.html" class="explore-btn">
                Explore Products →
            </a>

        </div>
    `;

    return;
}

    wishlist.forEach(function(product) {

        if (typeof product !== "object") return;

        wishlistItems.innerHTML += `
            <div class="wishlist-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price.toLocaleString("en-IN")}</p>

                <button onclick="addToCart('${product.name}', ${product.price})">
                    Add to Cart
                </button>

                <button onclick="removeFromWishlist('${product.name}')">
                    Remove
                </button>

            </div>
        `;
    });
}
// Restore saved hearts after page refresh
function restoreWishlistHearts() {

    document.querySelectorAll(".wishlist-heart").forEach(function(button) {

        let name = button.getAttribute("data-product");

        let exists = wishlist.some(function(product) {
            return product.name === name;
        });

        if (exists) {
            button.innerText = "♥";
            button.classList.add("active");
        } else {
            button.innerText = "♡";
            button.classList.remove("active");
        }

    });
}
updateWishlist();
restoreWishlistHearts();
// Remove product from wishlist
function removeFromWishlist(name) {

    wishlist = wishlist.filter(function(product) {
        return typeof product === "object" && product.name !== name;
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlist();

    restoreWishlistHearts();
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function viewDetails(name, price, description, image) {

    modalProductName = name;
    modalProductPrice = price;
    modalProductQuantity = 1;

    document.getElementById("modal-name").innerText = name;
    document.getElementById("modal-description").innerText = description;
    document.getElementById("modal-image").src = image;
    document.getElementById("modal-image").alt = name;

    let discount = price * 0.10;

    document.getElementById("modal-original-price").innerText =
        "₹" + price.toFixed(2);

    document.getElementById("modal-discount").innerText =
        "10% OFF - You Save ₹" + discount.toFixed(2);

    document.getElementById("modal-price").innerText =
        "Final Price: ₹" + (price - discount).toFixed(2);

    document.getElementById("modal-quantity").innerText = 1;

    document.getElementById("product-modal").style.display = "flex";
}
function changeModalQuantity(change) {

    modalProductQuantity += change;

    if (modalProductQuantity < 1) {
        modalProductQuantity = 1;
    }

    document.getElementById("modal-quantity").innerText =
        modalProductQuantity;
}

function addModalToCart() {

    for (let i = 0; i < modalProductQuantity; i++) {
        addToCart(modalProductName, modalProductPrice);
    }

    closeProductModal();
}
function closeProductModal() {
    let modal = document.getElementById("product-modal");

    if (modal) {
        modal.style.display = "none";
    }
}

// CONTACT FORM
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all the fields.");
            return;
        }

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();
    });
}

// SHOW / HIDE LOGIN PASSWORD

const togglePassword = document.getElementById("toggle-password");
const loginPassword = document.getElementById("login-password");

if (togglePassword && loginPassword) {

    togglePassword.addEventListener("click", function() {

        if (loginPassword.type === "password") {
            loginPassword.type = "text";
            togglePassword.innerText = "Hide";
        } else {
            loginPassword.type = "password";
            togglePassword.innerText = "Show";
        }

    });

}
// SHOW / HIDE REGISTER PASSWORDS
const registerToggles = document.querySelectorAll(".register-toggle");

registerToggles.forEach(function(button) {
    button.addEventListener("click", function() {

        const targetId = button.getAttribute("data-target");
        const passwordField = document.getElementById(targetId);

        if (passwordField.type === "password") {
            passwordField.type = "text";
            button.innerText = "Hide";
        } else {
            passwordField.type = "password";
            button.innerText = "Show";
        }
    });
});
// REGISTER FORM VALIDATION
const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration successful! Welcome to CodeAlpha Shoppy.");

        registerForm.reset();
    });
}
// LOGIN FORM VALIDATION
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        if (email === "" || password === "") {
            alert("Please enter your email and password.");
            return;
        }

        alert("Login form submitted successfully!");
        loginForm.reset();
    });
}