
const itemsContainer = document.getElementById("items-container");
const filterButtons = document.getElementById("filter-buttons");
const wishlistContainer = document.getElementById("wishlist-container");
const searchInput = document.getElementById("search-input");

const detailView = document.getElementById("detail-view");
const backButton = document.getElementById("back-button");
const detailName = document.getElementById("detail-name");
const detailCategory = document.getElementById("detail-category");
const detailPreparation = document.getElementById("detail-preparation");
const detailDay = document.getElementById("detail-day");

const emptyMessage = document.getElementById("empty-message");
const notFoundMessage = document.getElementById("not-found-message");

const filterSection = filterButtons.closest("section");
const wishlistSection = wishlistContainer.closest("section");
const detailWishlistButton = document.getElementById("detail-wishlist-btn");

function loadWishlist() {
    try {
        const savedItems = JSON.parse(
            localStorage.getItem("wishlistItems")
        );

        return Array.isArray(savedItems) ? savedItems : [];

    } catch (error) {
        console.error("Could not load wishlist:", error);
        return [];
    }
}

let wishlistItems = loadWishlist();
let allWasteItems = [];
let selectedCategory = "All";

// Load waste items from JSON
async function loadWasteItems() {
    try {
        const response = await fetch("data/waste-items.json");

        if (!response.ok) {
            throw new Error("Unable to load waste items");
        }

        allWasteItems = await response.json();

        createFilterButtons();
        displayWishlist();
        handleRoute();

    } catch (error) {
        console.error("Error:", error);
        itemsContainer.textContent =
            "Sorry! Waste items could not be loaded.";
    }
}

// Create category filter buttons
function createFilterButtons() {
    const categories = [
        "All",
        ...new Set(allWasteItems.map(item => item.category))
    ];

    filterButtons.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category;
        button.type = "button";
        button.className = "filter-btn";
        button.setAttribute(
            "aria-pressed",
            category === selectedCategory ? "true" : "false"
        );

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedCategory = category;
            createFilterButtons();
            renderCatalogue();
        });

        filterButtons.appendChild(button);
    });
}

// Search and category filtering
function renderCatalogue() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredItems = allWasteItems.filter(item => {
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayWasteItems(filteredItems);
}

// Display waste item cards
function displayWasteItems(items) {
    itemsContainer.innerHTML = "";

    emptyMessage.hidden = items.length !== 0;

    items.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = item.category;

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const preparation = document.createElement("p");
        preparation.textContent =
            "Preparation: " + item.preparationNote;

        const collection = document.createElement("p");
        collection.textContent =
            "Collection Day: " + item.collectionDay;

        // View Details Button
        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";
        detailsButton.className = "details-btn";

        detailsButton.addEventListener("click", () => {
            location.hash = "#/item/" + encodeURIComponent(item.id);
        });

        // Wishlist Button
        const wishlistButton = document.createElement("button");
        wishlistButton.textContent = "❤️ Add to Wishlist";
        wishlistButton.className = "wishlist-btn";

        wishlistButton.addEventListener("click", () => {
            const alreadyAdded = wishlistItems.some(
                savedItem => savedItem.id === item.id
            );

            if (alreadyAdded) {
                alert("This item is already in your wishlist!");
                return;
            }

            wishlistItems.push(item);

            localStorage.setItem(
                "wishlistItems",
                JSON.stringify(wishlistItems)
            );

            displayWishlist();
            alert(item.name + " added to your wishlist! ❤️");
        });

        card.append(
            category,
            heading,
            preparation,
            collection,
            detailsButton,
            wishlistButton
        );

        itemsContainer.appendChild(card);
    });
}

// Display Wishlist Items
function displayWishlist() {
    wishlistContainer.innerHTML = "";

    if (wishlistItems.length === 0) {
        wishlistContainer.textContent = "No favourite items yet.";
        return;
    }

    wishlistItems.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        removeButton.addEventListener("click", () => {
            wishlistItems = wishlistItems.filter(
                savedItem => savedItem.id !== item.id
            );

            localStorage.setItem(
                "wishlistItems",
                JSON.stringify(wishlistItems)
            );

            displayWishlist();
        });

        card.append(heading, category, removeButton);
        wishlistContainer.appendChild(card);
    });
}

// Open item detail view
function showItemDetails(item) {
    detailName.textContent = item.name;
    detailCategory.textContent = item.category;
    detailPreparation.textContent = item.preparationNote;
    detailDay.textContent = item.collectionDay;
    detailWishlistButton.textContent = wishlistItems.some(
        savedItem => savedItem.id === item.id
    )
        ? "❤️ Saved to Wishlist"
        : "❤️ Add to Wishlist";

    detailWishlistButton.onclick = () => {
        const alreadyAdded = wishlistItems.some(
            savedItem => savedItem.id === item.id
        );

        if (alreadyAdded) {
            alert("This item is already in your wishlist!");
            return;
        }

        wishlistItems.push(item);

        localStorage.setItem(
            "wishlistItems",
            JSON.stringify(wishlistItems)
        );

        displayWishlist();
        detailWishlistButton.textContent = "❤️ Saved to Wishlist";

        alert(item.name + " added to your wishlist!");
    };
    filterSection.hidden = true;
    itemsContainer.hidden = true;
    emptyMessage.hidden = true;
    wishlistSection.hidden = true;

    detailView.hidden = false;
    notFoundMessage.hidden = true;
}

// Show catalogue view
function showCatalogue() {
    detailView.hidden = true;
    notFoundMessage.hidden = true;

    filterSection.hidden = false;
    itemsContainer.hidden = false;
    wishlistSection.hidden = false;

    createFilterButtons();
    renderCatalogue();
}

// Handle URL routes
function handleRoute() {
    if (allWasteItems.length === 0) return;

    const hash = location.hash;

    if (hash.startsWith("#/item/")) {
        const itemId = hash.substring("#/item/".length);

        let decodedId;

        try {
            decodedId = decodeURIComponent(itemId);
        } catch {
            showNotFound();
            return;
        }

        const item = allWasteItems.find(
            item => String(item.id) === decodedId
        );

        if (item) {
            showItemDetails(item);
        } else {
            showNotFound();
        }

    } else if (hash === "" || hash === "#" || hash === "#/") {
        showCatalogue();

    } else {
        showNotFound();
    }
}

// Unknown item message
function showNotFound() {
    detailView.hidden = true;
    filterSection.hidden = true;
    itemsContainer.hidden = true;
    wishlistSection.hidden = true;
    emptyMessage.hidden = true;

    notFoundMessage.hidden = false;
}

// Search input event
searchInput.addEventListener("input", () => {
    renderCatalogue();
});

// Browser back and forward navigation
window.addEventListener("hashchange", handleRoute);

// Back to catalogue button
backButton.addEventListener("click", () => {
    if (history.length > 1) {
        history.back();
    } else {
        location.hash = "#/";
    }
});

// Display saved wishlist and start catalogue
loadWasteItems();
