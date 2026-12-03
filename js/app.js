
const itemsContainer = document.getElementById("items-container");
const filterButtons = document.getElementById("filter-buttons");
const wishlistContainer = document.getElementById("wishlist-container");

let wishlistItems = JSON.parse(localStorage.getItem("wishlistItems")) || [];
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
        displayWasteItems(allWasteItems);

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

            const filteredItems = category === "All"
                ? allWasteItems
                : allWasteItems.filter(
                    item => item.category === category
                );

            displayWasteItems(filteredItems);
        });

        filterButtons.appendChild(button);
    });
}

// Display waste item cards
function displayWasteItems(items) {

    itemsContainer.innerHTML = "";

    if (items.length === 0) {
        itemsContainer.textContent = "No items found.";
        return;
    }

    items.forEach(item => {

        const card = document.createElement("article");
        card.className = "item-card";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = item.category;

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const preparation = document.createElement("p");
        preparation.innerHTML = "<strong>Preparation:</strong> ";
        preparation.append(
            document.createTextNode(item.preparationNote)
        );

        const collection = document.createElement("p");
        collection.innerHTML = "<strong>Collection Day:</strong> ";
        collection.append(
            document.createTextNode(item.collectionDay)
        );

        // View Details Button
        const detailsButton = document.createElement("button");

        detailsButton.textContent = "View Details";
        detailsButton.className = "details-btn";

        detailsButton.addEventListener("click", () => {
            alert(
                "Waste Item Details\n\n" +
                "Name: " + item.name + "\n" +
                "Category: " + item.category + "\n" +
                "Preparation: " + item.preparationNote + "\n" +
                "Collection Day: " + item.collectionDay
            );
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

            renderWishlist();

            alert(item.name + " added to your wishlist! ❤️");
        });

        // Add all elements to card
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
function renderWishlist() {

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
        // Create Remove Button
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

            renderWishlist();
        });

        card.append(heading, category, removeButton);

        wishlistContainer.appendChild(card);
    });
}
// Display saved wishlist when page loads
renderWishlist();
// Start catalogue
loadWasteItems();
