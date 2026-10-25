
const searchBar = document.getElementById("pl_search_bar");
const categoryDropdown = document.getElementById("category_dropdown");
const sortDropdown = document.getElementById("sort_dropdown");

const productCards = document.querySelectorAll(".product_card");
const noProductsMessage = document.getElementById("no_products_message");
const resetButton = document.querySelector(".clear_filters");

// Search and category filtering
function filterProducts() {
    const searchText = searchBar.value.toLowerCase().trim();
    const selectedCategory = categoryDropdown.value;
    let visibleProducts = 0;

    productCards.forEach(function (card) {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const productCategory = card.querySelector(".product_category").textContent.toLowerCase();
        const productKeywords = (card.dataset.keywords || "").toLowerCase();

        const matchesSearch =
            productName.includes(searchText) ||
            productCategory.includes(searchText) ||
            productKeywords.includes(searchText);

        const matchesCategory =
            selectedCategory === "all-categories" ||
            productCategory === selectedCategory.replace("-", " ");

        if (matchesSearch && matchesCategory) {
            card.style.display = "flex";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }
    });

    noProductsMessage.style.display =
        visibleProducts === 0 ? "block" : "none";
}

// Sorting
function sortProducts() {
    const sortValue = sortDropdown.value;
    const productGrid = document.querySelector(".product_grid");
    const sortedCards = [...productCards];

    if (sortValue === "name-asc") {
        sortedCards.sort(function (a, b) {
            const nameA = a.querySelector("h3").textContent;
            const nameB = b.querySelector("h3").textContent;

            return nameA.localeCompare(nameB);
        });
    } else if (sortValue === "name-desc") {
        sortedCards.sort(function (a, b) {
            const nameA = a.querySelector("h3").textContent;
            const nameB = b.querySelector("h3").textContent;

            return nameB.localeCompare(nameA);
        });
    }

    sortedCards.forEach(function (card) {
        productGrid.appendChild(card);
    });
}

// Reset all filters
function resetFilters() {
    searchBar.value = "";
    categoryDropdown.value = "all-categories";
    sortDropdown.value = "recommended";

    sortProducts();
    filterProducts();
}

// Event listeners
searchBar.addEventListener("input", filterProducts);
categoryDropdown.addEventListener("change", filterProducts);

sortDropdown.addEventListener("change", function () {
    sortProducts();
    filterProducts();
});

resetButton.addEventListener("click", resetFilters);
