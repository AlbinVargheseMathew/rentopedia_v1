const cart = document.getElementById("cart");

const subtotalElement = document.getElementById("subtotal");
const depositElement = document.getElementById("deposit");
const deliveryElement = document.getElementById("delivery");
const totalElement = document.getElementById("total");

const itemCountElement = document.getElementById("item-count");
const emptyMessage = document.getElementById("empty-message");

const checkoutButton = document.getElementById("checkout");
const checkoutMessage = document.querySelector(".checkout-message");


// Format price in Indian Rupees
function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}


// Update order summary
function updateSummary() {

    let subtotal = 0;
    let deposit = 0;
    let itemCount = 0;

    const products = cart.querySelectorAll(".cart");

    products.forEach(function(item) {

        const price = Number(item.dataset.price);
        const securityDeposit = Number(item.dataset.deposit);
        const period = item.dataset.period;

        const quantity = Number(
            item.querySelector(".qty").innerText
        );

        const days = Number(
            item.querySelector(".days").value
        );

        let rentalCost;

        // Daily rental calculation
        if (period === "day") {

            rentalCost = price * days;

        }

        // Weekly rental calculation
        else if (period === "week") {

            rentalCost = Math.ceil(days / 7) * price;

        }

        // Calculate subtotal and deposit
        subtotal += rentalCost * quantity;

        deposit += securityDeposit * quantity;

        itemCount += quantity;

    });


    // Delivery charges (currently free)
    const delivery = 0;

    // Final amount
    const total = subtotal + deposit + delivery;


    // Display calculations
    subtotalElement.innerText = formatPrice(subtotal);

    depositElement.innerText = formatPrice(deposit);

    deliveryElement.innerText = formatPrice(delivery);

    totalElement.innerText = formatPrice(total);


    // Update item count
    itemCountElement.innerText =
        itemCount + (itemCount === 1 ? " item" : " items");


    // Check empty cart
    if (products.length === 0 || itemCount === 0) {

        emptyMessage.hidden = false;

        checkoutButton.disabled = true;

    } else {

        emptyMessage.hidden = true;

        checkoutButton.disabled = false;

    }

}


// Handle quantity and remove buttons
cart.addEventListener("click", function(event) {

    const item = event.target.closest(".cart");

    if (!item) {
        return;
    }

    const quantityElement = item.querySelector(".qty");

    let quantity = Number(quantityElement.innerText);


    // Increase quantity
    if (event.target.classList.contains("plus")) {

        quantity++;

        quantityElement.innerText = quantity;

    }


    // Decrease quantity
    if (event.target.classList.contains("minus")) {

        if (quantity > 1) {

            quantity--;

            quantityElement.innerText = quantity;

        }

    }


    // Remove product
    if (event.target.classList.contains("remove")) {

        item.remove();

        checkoutMessage.innerText = "";

    }


    updateSummary();

});


// Rental days change
cart.addEventListener("change", function(event) {

    if (event.target.classList.contains("days")) {

        let days = Number(event.target.value);

        if (!Number.isInteger(days) || days < 1) {
            days = 1;
        }

        if (days > 365) {
            days = 365;
        }

        event.target.value = days;

        updateSummary();

    }

});


// Checkout button
checkoutButton.addEventListener("click", function() {

    const products = cart.querySelectorAll(".cart");

    if (products.length === 0) {

        checkoutMessage.innerText =
            "Your cart is empty.";

        return;

    }

    checkoutMessage.innerText =
        "Your cart is ready for checkout!";

    // Connect your actual checkout page here.
    // Example:
    // window.location.href = "checkout.html";

});


// Initial calculation
updateSummary();