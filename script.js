// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(name, price) {

    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to your cart!");
}

// Display cart products
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("cart-total");

    if (!cartItems || !totalElement) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${itemTotal}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalElement.innerHTML = "Total: ₹" + total;
}

// Remove product
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Calculate order total
    let total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // Create new order
    let newOrder = {
        orderId: Date.now(),
        date: new Date().toLocaleString(),
        items: [...cart],
        total: total
    };

    // Save order history
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    cart = [];

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Your order has been placed successfully!");

    // Open Order History
    window.location.href = "orders.html";
}

// Load cart when page opens
displayCart();
function searchFlowers() {

    let input = document.getElementById("flowerSearch").value.toLowerCase();

    let flowers = document.querySelectorAll(".product-card");

    flowers.forEach(function(flower) {

        let flowerName = flower.querySelector("h3").textContent.toLowerCase();

        if (flowerName.includes(input)) {
            flower.style.display = "block";
        } else {
            flower.style.display = "none";
        }

    });

}
function showAllFlowers() {

    let flowers = document.querySelectorAll(".product-card");

    flowers.forEach(function(flower) {
        flower.style.display = "block";
    });

    document.getElementById("flowerSearch").value = "";

}
// WISHLIST FUNCTIONALITY

function addToWishlist(name, price, image) {

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    let existingItem = wishlist.find(item => item.name === name);

    if (existingItem) {
        alert(name + " is already in your Wishlist!");
        return;
    }

    wishlist.push({
        name: name,
        price: price,
        image: image
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert(name + " added to your Wishlist! ❤️");
}