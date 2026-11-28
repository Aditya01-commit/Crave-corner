# Crave-corner
# Crave Corner

Crave Corner is a responsive food ordering website demo built with plain HTML, CSS, and JavaScript. Visitors can browse separate food categories, search for dishes, add items to a shopping cart, adjust quantities, and see the cart total update.

> **Project tagline:** Crave it. Click it. Enjoy it.

## Features

- Separate menus for main course, junk food, healthy food, drinks, and sweets
- Search dishes by name or description
- Add dishes to the cart and increase or decrease quantities
- Automatically calculate the cart item count and subtotal
- Save the cart in the browser with `localStorage`
- Responsive layout for desktop and mobile screens
- Food photographs loaded from Unsplash
- No framework, build tools, or external data API required

## Pages

| Page | Menu |
| --- | --- |
| `index.html` | Home page and category chooser |
| `main-course.html` | Main course dishes |
| `junk-food.html` | Burgers, pizza, and fries |
| `healthy.html` | Salads and grain bowls |
| `drinks.html` | Coffee, tea, and shakes |
| `sweets.html` | Cakes, tarts, and cheesecake |


## Run the project

1. Download or clone the repository.
2. Keep all the HTML files, `style.css`, and `script.js` together in the same folder.
3. Open `index.html` in a web browser.

The menu photos and Google Fonts are loaded online, so an internet connection is needed to display them. The cart itself runs in the browser and does not require an account or server.

## How it works

- **HTML** provides the page structure, category links, dish grid, and cart drawer.
- **CSS** defines the visual style and changes the layout for smaller screens.
- **JavaScript** stores the dish data, displays the dishes for the current category, handles search and cart actions, calculates totals, and saves the cart in `localStorage`.

Each category page sets its category on the `<body>` element. The shared JavaScript reads that value and displays only dishes belonging to that category.

## Demo checkout

The checkout button displays a demo message. This project does not process payments or send orders to a restaurant.
