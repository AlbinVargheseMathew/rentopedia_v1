//images click
console.log("Rentopedia Product Details Page loaded!");

const mainImage = document.querySelector(".main_image img")
const thumbnails = document.querySelectorAll(".thumbnail_images img")

thumbnails.forEach(function(thumbnail) {
    thumbnail.addEventListener("click", function() {
        mainImage.src = thumbnail.src;
    });
});


//Colors & Storage click option
const colourButtons = document.querySelectorAll(".product_colours button");
const storageButtons = document.querySelectorAll(".product_storage button");

colourButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        colourButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
    });
});

storageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        storageButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
    });
});


//quantity feature
const decreaseValue = document.getElementById("decreaseQuantity")
const quantityValue = document.getElementById("quantity")
const increaseValue = document.getElementById("increaseQuantity")

decreaseValue.addEventListener('click', function(){
    if (quantity > 1) {
        quantity--;
        quantityValue.textContent = quantity;
    }
});

let quantity = 1;
increaseValue.addEventListener('click', function(){
    quantity++;
    quantityValue.textContent = quantity;
});


// ADD to cart button
const addToCartButton = document.querySelector(".add_to_cart");
const cartMessage = document.getElementById("cartMessage");

addToCartButton.addEventListener("click", function () {
    cartMessage.classList.remove("hidden");
});


//wishlist button
const wishlistButton = document.getElementById("wishlistButton");
const wishlistHeart = document.getElementById("wishlistHeart");
const wishlistText = document.getElementById("wishlistText");

wishlistButton.addEventListener("click", function () {

    if (wishlistButton.classList.contains("wishlist_selected")) {

        // Remove from wishlist
        wishlistHeart.textContent = "♡";
        wishlistText.textContent = "Add to Wishlist";
        wishlistButton.classList.remove("wishlist_selected");

    } else {

        // Add to wishlist
        wishlistHeart.textContent = "♥";
        wishlistText.textContent = "Added to Wishlist";
        wishlistButton.classList.add("wishlist_selected");

    }

});




