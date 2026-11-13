
// Get cart data
const cartData = JSON.parse(
    localStorage.getItem("rentopediaCart") || "[]"
);


// Display Order Summary
function updateSummary() {

    const orderItems = document.getElementById("order-items");

    orderItems.innerHTML = "";

    let subtotal = 0;
    let deposit = 0;

    cartData.forEach(function(item) {

        const price = Number(item.price);
        const itemDeposit = Number(item.deposit);
        const quantity = Number(item.quantity);

        subtotal += price * quantity;
        deposit += itemDeposit * quantity;

        const product = document.createElement("div");
        product.className = "product";

        const image = document.createElement("img");

        image.src = item.image || 
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400";

        image.alt = item.name;

        const details = document.createElement("div");

        details.innerHTML = `
            <h3>${item.name}</h3>
            <p>Quantity: ${quantity}</p>
            <p>Price: ₹${price}</p>
            <p>Deposit: ₹${itemDeposit}</p>
        `;

        product.appendChild(image);
        product.appendChild(details);

        orderItems.appendChild(product);

    });

    document.getElementById("subtotal").innerText = "₹" + subtotal;
    document.getElementById("deposit").innerText = "₹" + deposit;
    document.getElementById("total").innerText =
        "₹" + (subtotal + deposit);

    if (cartData.length === 0) {
        orderItems.innerText = "Your cart is empty";
    }
}


// Save Personal Details
document.getElementById("save-details").addEventListener("click", function() {

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all details");
        return;
    }

    const customer = {
        name: name,
        phone: phone,
        address: address
    };

    localStorage.setItem("customerDetails", JSON.stringify(customer));

    document.getElementById("save-message").innerText =
        "Details saved successfully!";
});


// Load Saved Details
const savedDetails = JSON.parse(
    localStorage.getItem("customerDetails") || "{}"
);

document.getElementById("name").value = savedDetails.name || "";
document.getElementById("phone").value = savedDetails.phone || "";
document.getElementById("address").value = savedDetails.address || "";


// Rental Date Validation
const startDate = document.getElementById("start-date");
const returnDate = document.getElementById("return-date");

const today = new Date().toISOString().split("T")[0];

startDate.min = today;
returnDate.min = today;

startDate.addEventListener("change", function() {

    returnDate.min = startDate.value;

    if (returnDate.value && returnDate.value <= startDate.value) {
        returnDate.value = "";
    }

});


// Place Order
document.getElementById("place-order").addEventListener("click", function() {

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    const payment = document.querySelector('input[name="payment"]:checked');

    if (!name || !phone || !address) {
        alert("Please enter your personal details");
        return;
    }

    if (!startDate.value || !returnDate.value) {
        alert("Please select rental dates");
        return;
    }

    if (returnDate.value <= startDate.value) {
        alert("Return date must be after start date");
        return;
    }

    if (!payment) {
        alert("Please select a payment method");
        return;
    }

    if (cartData.length === 0) {
        alert("Your cart is empty");
        return;
    }

    alert("Booking confirmed successfully!");

});


// Initial calculation
updateSummary();
