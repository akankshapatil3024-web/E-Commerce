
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

    let discountedPrice = price * 0.90;

    let product = {
        name: name,
        price: discountedPrice
    };

    cart.push(product);

    updateCart();
}


function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");
    let total = document.getElementById("total");
    let orderSummary = document.getElementById("order-summary");

    let sum = 0;

    cart.forEach(function(product) {
        sum += Number(product.price);
    });

    // Update cart count wherever it exists
    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    // Update total wherever it exists
    if (total) {
        total.innerText = "₹" + sum.toFixed(2);
    }

    // Update cart items only on pages containing the cart
    if (cartItems) {

        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerText = "Your cart is empty.";
        } else {

            cart.forEach(function(product, index) {

                cartItems.innerHTML += `
                    <p>
                        ${product.name} - ₹${Number(product.price).toFixed(2)}
                        <button onclick="removeItem(${index})">
                            Remove
                        </button>
                    </p>
                `;

            });
        }
    }

    if (orderSummary) {
        orderSummary.innerText = "Total Items: " + cart.length;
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

    let confirmOrder = confirm(
        "Are you sure you want to place your order?"
    );

    if (confirmOrder) {
        alert("Congratulations! Your order has been placed successfully!");

        cart = [];
        updateCart();
    }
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
        alert("Your cart is already empty!");
        return;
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
