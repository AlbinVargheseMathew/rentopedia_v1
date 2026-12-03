console.log("Rentopedia Product Details Page loaded!");

// ===== Image gallery =====
const mainImage = document.querySelector(".main_image img");
const thumbnails = document.querySelectorAll(".thumbnail_images img");

thumbnails.forEach(function (thumbnail) {
    thumbnail.addEventListener("click", function () {
        mainImage.src = thumbnail.src;
        mainImage.alt = thumbnail.alt;

        thumbnails.forEach(function (item) {
            item.classList.remove("active");
        });
        thumbnail.classList.add("active");
    });
});

// ===== Colour & storage selection =====
function setupSingleSelect(selector) {
    const buttons = document.querySelectorAll(selector);

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            buttons.forEach(function (item) {
                item.classList.remove("selected");
            });
            button.classList.add("selected");
        });
    });
}

setupSingleSelect(".product_colours button");
setupSingleSelect(".product_storage button");

// ===== Quantity =====
const decreaseValue = document.getElementById("decreaseQuantity");
const quantityValue = document.getElementById("quantity");
const increaseValue = document.getElementById("increaseQuantity");

let quantity = 1;

decreaseValue.addEventListener("click", function () {
    if (quantity > 1) {
        quantity--;
        quantityValue.textContent = quantity;
    }
});

increaseValue.addEventListener("click", function () {
    quantity++;
    quantityValue.textContent = quantity;
});

// ===== Add to cart =====
const addToCartButton = document.querySelector(".add_to_cart");
const cartMessage = document.getElementById("cartMessage");

addToCartButton.addEventListener("click", function () {
    cartMessage.classList.remove("hidden");
});

// ===== Wishlist =====
const wishlistButton = document.getElementById("wishlistButton");
const wishlistHeart = document.getElementById("wishlistHeart");
const wishlistText = document.getElementById("wishlistText");

wishlistButton.addEventListener("click", function () {
    if (wishlistButton.classList.contains("wishlist_selected")) {
        wishlistHeart.textContent = "♡";
        wishlistText.textContent = "Add to Wishlist";
        wishlistButton.classList.remove("wishlist_selected");
    } else {
        wishlistHeart.textContent = "♥";
        wishlistText.textContent = "Added to Wishlist";
        wishlistButton.classList.add("wishlist_selected");
    }
});