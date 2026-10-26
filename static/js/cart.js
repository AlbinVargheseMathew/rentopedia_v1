
const cart = document.getElementById("cart");

// Quantity increase
cart.addEventListener("click", function (event) {
    const item = event.target.closest(".cart");

    const quantity = item.querySelector(".qty");

    // Plus button
    if (event.target.classList.contains("plus")) {
        quantity.innerText = Number(quantity.innerText) + 1;
    }

    // Minus button
    if (event.target.classList.contains("minus")) {
        let currentQty = Number(quantity.innerText);

        if (currentQty > 1) {
            quantity.innerText = currentQty - 1;
        }
    }

    // Remove button
    if (event.target.classList.contains("remove")) {
        item.remove();
    }

    //  cart is empty
    const empty= document.getElementById("empty-message");

    if (cart.querySelectorAll(".cart").length === 0) {
        empty.hidden = false;
    } else {
        empty.hidden = true;
    }
});
