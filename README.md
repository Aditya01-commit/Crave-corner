# Crave Corner

A responsive, front-end restaurant menu demo. Browse dishes by category, search the menu, get suggestions based on a craving, and build a shopping bag with combo deals.

## Features

- Six menu categories: Main course, Junk food, Healthy, Drinks, Sweets, and Combos
- Search within each category
- Craving picker with suggested dishes
- Dish cards with photos, descriptions, prices, and add-to-bag buttons
- Combo cards that show a photo for each included item
- Shopping bag with quantity controls, subtotal, and a meal deal discount
- Cart contents saved in browser local storage
- Responsive layout for desktop and mobile screens

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a web browser.

For a local web server, you can also run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Home page, craving picker, and category links |
| `main-course.html` | Main course menu |
| `junk-food.html` | Junk food menu |
| `healthy.html` | Healthy menu |
| `drinks.html` | Drinks menu |
| `sweets.html` | Sweets menu |
| `combos.html` | Combo menu |
| `style.css` | Shared layout, styling, and responsive rules |
| `script.js` | Dish data, menu rendering, search, cart, and combo logic |

## Update the menu

Menu items are stored in the `dishes` array near the top of `script.js`. Each dish has an ID, name, category, price, tag, description, and image URL. Combo dishes use an `includes` array containing the IDs of the dishes in that combo.

## Notes

- Checkout is a demo interaction; it does not process payments or create orders.
- Menu photos are loaded from Unsplash, and the display fonts are loaded from Google Fonts, so an internet connection is needed for those assets.
- Prices are shown in US dollars.
