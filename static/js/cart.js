const cart = document.getElementById("cart-items")

cart.addEventListener("click",function(event){
    const item=event.target.closest(".cart-item");
    if(!item) return;
    const quantity = item.querySelector(".qty")
// increase quantity
    if(event.target.classList.contains("plus")){
        quantity.innerText = Number(quantity.innerText)+1;
    }

// decrease quantity
  
    if(event.target.classList.contains("minus")){
        let currentQty = Number(quantity.innerText);

        if(currentQty > 1){
            quantity.innerText = currentQty -1;
        }
        if(currentQty > 0){
            quantity.innerText = currentQty -1;
        }

    }

// remove item
    if(event.target.classList.contains("remove")){
        item.remove();
    }
    updateSummary();
})

// Calculate total amount
function updateSummary() {

    const items = document.querySelectorAll(".cart-item");

    let subtotal = 0;
    let deposit = 0;

    items.forEach(function(item) {

        const price = Number(item.dataset.price);
        const itemDeposit = Number(item.dataset.deposit);
        const quantity = Number(item.querySelector(".qty").innerText);

        subtotal += price * quantity;
        deposit += itemDeposit * quantity;

    });

    // Total amount
    let total = subtotal + deposit;

    document.getElementById("subtotal").innerText = "₹" + subtotal;
    document.getElementById("deposit").innerText = "₹" + deposit;
    document.getElementById("total").innerText = "₹" + total;

    // Empty cart message
    document.getElementById("empty-message").hidden =
        items.length !== 0;

    // Disable checkout if cart is empty
    document.getElementById("checkout").disabled =
        items.length === 0;
}


// Checkout button
document.getElementById("checkout").addEventListener("click", function() {

    const items = document.querySelectorAll(".cart-item");

    if (items.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const cartData = [];

    items.forEach(function(item) {

        cartData.push({
            name: item.querySelector("h3").innerText,
            price: Number(item.dataset.price),
            deposit: Number(item.dataset.deposit),
            quantity: Number(item.querySelector(".qty").innerText)
        });

    });

    // Save cart data
    localStorage.setItem("rentopediaCart", JSON.stringify(cartData));

    // Go to checkout page
    window.location.href = "checkout.html";

});


// Initial calculation
updateSummary();