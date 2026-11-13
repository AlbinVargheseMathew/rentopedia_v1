
 
// 1. HTML ELEMENTS
 
const searchBar = document.getElementById("pl_search_bar");
const searchForm = document.getElementById("searchForm");

const sortButtons = document.querySelectorAll(".sort_option");

const productCards = document.querySelectorAll(".product_card");
const productGrid = document.querySelector(".product_grid");

const noProductsMessage = document.getElementById("no_products_message");
const resetButton = document.querySelector(".clear_filters");

const availableFilter = document.getElementById("available_filter");
const unavailableFilter = document.getElementById("unavailable_filter");

const categoryButtons = document.querySelectorAll(".category_toggle");
const subcategoryLinks = document.querySelectorAll(".subcategory_list a");


 
// 2. SELECTED FILTERS
 
let selectedCategory = "";
let selectedSubcategory = "";

// Store the original product order
const originalCards = Array.from(productCards);


 
// 3. GET CATEGORY NAME
 

function getCategoryName(button) {

    // Remove the arrow symbol before getting the category name
    const arrow = button.querySelector("span");

    let categoryName = button.textContent;

    if (arrow) {
        categoryName = categoryName.replace(arrow.textContent, "");
    }

    return categoryName.trim().toLowerCase();
}


 
// 4. EXPAND AND COLLAPSE CATEGORIES
 

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.parentElement;

        const categoryName = getCategoryName(button);

        const isAlreadyOpen = category.classList.contains("active");

        // Close all categories
        document.querySelectorAll(".sidebar_category").forEach(function (item) {
            item.classList.remove("active");
        });

        // Open the clicked category
        if (!isAlreadyOpen) {
            category.classList.add("active");
        }

        // Update selected category
        selectedCategory = isAlreadyOpen ? "" : categoryName;

        // Clear previous subcategory selection
        selectedSubcategory = "";

        filterProducts();

    });

});


 
// 5. FILTER BY SUBCATEGORY
 

subcategoryLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        // Get selected subcategory
        selectedSubcategory = link.textContent.trim()
            .toLowerCase()
            .replace(/\s+/g, "-");

        // Get parent category
        const parentCategory = link.closest(".sidebar_category");

        const categoryButton = parentCategory.querySelector(".category_toggle");

        selectedCategory = getCategoryName(categoryButton);

        // Close other categories and keep the selected one open
        document.querySelectorAll(".sidebar_category").forEach(function (item) {
            item.classList.remove("active");
        });

        parentCategory.classList.add("active");

        filterProducts();

    });

});


 
// 6. SEARCH AND FILTER PRODUCTS
 

function filterProducts() {

    const searchText = searchBar.value.toLowerCase().trim();

    const showAvailable = availableFilter.checked;
    const showUnavailable = unavailableFilter.checked;

    let visibleProducts = 0;

    productCards.forEach(function (card) {

        const productName = card.querySelector("h3")
            .textContent.toLowerCase();

        const productCategory = card.querySelector(".product_category")
            .textContent.trim().toLowerCase();

        const productKeywords = (card.dataset.keywords || "")
            .toLowerCase();

        const productSubcategory = card.dataset.subcategory || "";

        const availability = card.querySelector(".product_availability");

        const isAvailable = !availability.classList.contains("unavailable");


        // Search condition
        const matchesSearch =
            productName.includes(searchText) ||
            productCategory.includes(searchText) ||
            productKeywords.includes(searchText);


        // Category condition
        const matchesCategory =
            selectedCategory === "" ||
            productCategory === selectedCategory;


        // Subcategory condition
        const matchesSubcategory =
            selectedSubcategory === "" ||
            productSubcategory === selectedSubcategory;


        // Availability condition
        let matchesAvailability = true;

        if (showAvailable && !showUnavailable) {

            matchesAvailability = isAvailable;

        } else if (!showAvailable && showUnavailable) {

            matchesAvailability = !isAvailable;

        }


        // Display matching products
        if (
            matchesSearch &&
            matchesCategory &&
            matchesSubcategory &&
            matchesAvailability
        ) {

            card.style.display = "flex";

            visibleProducts++;

        } else {

            card.style.display = "none";

        }

    });


    // Show message when no products match
    noProductsMessage.style.display =
        visibleProducts === 0 ? "block" : "none";

}


 
// 7. SORT PRODUCTS
 
function sortProducts(sortValue) {

    const sortedCards = Array.from(productCards);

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

    } else {

        sortedCards.splice(0, sortedCards.length, ...originalCards);

    }

    sortedCards.forEach(function (card) {
        productGrid.appendChild(card);
    });

    filterProducts();

}


// Update selected sorting option
function updateSortButton(selectedButton) {

    sortButtons.forEach(function (button) {

        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");

    });

    selectedButton.classList.add("active");
    selectedButton.setAttribute("aria-pressed", "true");

}


 
// 8. RESET ALL FILTERS
 

function resetFilters() {

    // Clear search
    searchBar.value = "";

    // Reset sorting
    const recommendedButton = document.querySelector(
    '.sort_option[data-sort="recommended"]'
);

updateSortButton(recommendedButton);

    // Clear availability filters
    availableFilter.checked = false;
    unavailableFilter.checked = false;

    // Clear selected categories
    selectedCategory = "";
    selectedSubcategory = "";


    // Close all sidebar categories
    document.querySelectorAll(".sidebar_category").forEach(function (item) {

        item.classList.remove("active");

    });


    // Restore original product order
    originalCards.forEach(function (card) {

        productGrid.appendChild(card);

    });


    // Display all products
    filterProducts();

}


 
// 9. EVENT LISTENERS
 

// Search while typing
searchBar.addEventListener("input", filterProducts);


// Prevent page reload when submitting search
searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    filterProducts();

});


// Availability filters
availableFilter.addEventListener("change", filterProducts);

unavailableFilter.addEventListener("change", filterProducts);


// Sorting
sortButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const sortValue = button.dataset.sort;

        updateSortButton(button);

        sortProducts(sortValue);

    });

});


// Reset button
resetButton.addEventListener("click", resetFilters);


 
// 10. INITIAL DISPLAY
filterProducts();