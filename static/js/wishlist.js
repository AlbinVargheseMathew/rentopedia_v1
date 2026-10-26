
const products = document.getElementById("products");
const empty = document.getElementById("empty");

function updateWishlist() {
    const total = products.querySelectorAll(".card").length;

    empty.hidden = total !== 0;
    products.hidden = total === 0;
}

products.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const card = button.closest(".card");

    if (!card) return;

    const itemName = card.querySelector("h3").textContent;

    if (button.classList.contains("remove-btn")) {
        card.remove();
        updateWishlist();
    }

    if (button.classList.contains("rent-btn")) {
        alert(`You selected ${itemName} for rental.`);
    }
});

updateWishlist();
