# CleanCity Services Catalogue

A responsive waste collection catalogue that helps users explore waste items, view preparation instructions, filter by category, and save favourite items to a wishlist.

## How to Open the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. The catalogue will open in your browser.

## Features

- 20 waste item cards loaded dynamically from a JSON file.
- CSS Grid layout.
- Category filtering.
- Item details.
- Add and remove wishlist items.
- Wishlist data saved using localStorage.
- Responsive design for desktop and mobile.
- Search waste items by name or category.
- Filter items by waste category.
- View item details using hash-based client-side routing.
- Browser back and forward navigation support.
- Friendly messages for empty search results and unknown item URLs.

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
