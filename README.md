# CleanCity Services Catalogue

A responsive waste collection catalogue that helps residents explore waste items, view preparation instructions, search and filter by category, and save favourite items to a wishlist.

## Live Website

**Live URL:** https://ushnaz.github.io/cleancity-services-catalogue/

**GitHub Repository:** https://github.com/ushnaz/cleancity-services-catalogue

## How to Open the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. The catalogue will open in your browser.

## Features

- 20 waste item cards loaded dynamically from a JSON file.
- Responsive CSS Grid layout.
- Search waste items by name or category.
- Filter items by waste category.
- View item details using hash-based client-side routing.
- Browser back and forward navigation support.
- Preparation notes and collection days for each item.
- Add items to wishlist from catalogue cards and detail view.
- Wishlist data saved using localStorage.
- Wishlist remains saved after page reload.
- Remove items from wishlist.
- Friendly messages for empty search results and unknown item URLs.
- Keyboard navigation and visible focus indicators.
- Accessible search input with an ARIA label.
- Responsive design for desktop and mobile screens.

## Wishlist Storage

The wishlist uses browser `localStorage` to save favourite waste items.

- `JSON.stringify()` converts wishlist data into a string for storage.
- `JSON.parse()` retrieves the saved wishlist.
- Saved items remain available after refreshing the page.
- Users can remove unwanted items from their wishlist.

## Sample Data

All 20 records in `data/waste-items.json` are generated sample data created for this project. They are fictional examples and do not represent actual collection schedules or official municipal records.

Each JSON record contains these fields:

| Field | Description |
|---|---|
| `id` | Unique item identifier |
| `name` | Name of the waste item |
| `category` | Waste category |
| `preparationNote` | Instructions for preparing the item for collection |
| `collectionDay` | Sample collection day |

## Testing Checklist

The following features were tested:

- [x] All 20 waste items load from JSON.
- [x] Search items by name.
- [x] Search items by category.
- [x] Filter items by category.
- [x] Search and category filters work together.
- [x] Empty search results show a friendly message.
- [x] View details of a waste item.
- [x] Browser back and forward navigation.
- [x] Unknown item URLs show a not-found message.
- [x] Add items to wishlist from catalogue cards.
- [x] Add items to wishlist from the detail view.
- [x] Wishlist remains saved after page reload.
- [x] Remove items from wishlist.
- [x] Empty wishlist message displays correctly.
- [x] Keyboard navigation and visible focus indicators.
- [x] Search input has an accessible label.
- [x] Responsive layout checked on desktop and mobile.

## Lighthouse Performance Report

Lighthouse audit performed in Chrome DevTools using Mobile mode in an Incognito window.

| Category | Score |
|---|---:|
| Performance | 87 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

Scores are based on one audit and may vary between runs.

## Demo Recording

A short screen recording demonstrating the catalogue, search, filters, item details, wishlist, and page reload functionality will be added here.

## Project Structure

```text
cleancity-services-catalogue/
├── css/
│   └── style.css
├── data/
│   └── waste-items.json
├── js/
│   └── app.js
├── generate-data.js
├── index.html
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- localStorage
- Git and GitHub
- GitHub Pages
- Chrome Lighthouse
 
 