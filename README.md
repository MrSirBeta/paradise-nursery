# Paradise Nursery

Paradise Nursery is a bilingual indoor plant shop built with React, Vite and Redux Toolkit. I built it to practice sharing state across a product catalog and a shopping cart.

## Explore the shop

Select **Get Started** to browse 18 houseplants in three collections. Each collection has six plants. Open a plant photo to see its botanical name, description and price in USD. Search by an English, Spanish or botanical name, or select a category to narrow the list.

**Add to Cart** adds one unit and disables that plant’s button. Change quantities in the cart or remove a plant to make its button available again. The badge counts every unit, and the order total is the sum of all line totals. The cart and language preference are stored in the browser.

**Checkout** displays a “Coming soon” message. This is a demonstration store with no payment processing.

## Run locally

Use Node.js 22.12 or newer with npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The EN / ES control switches languages.

## Test and build

```sh
npm test
npm run build
npm run preview
```

The tests cover the catalog, quantities, totals and removal. For a quick manual check, add a Monstera ($34) and a Fiddle-leaf Fig ($42). Increase the Monstera quantity to two. The cart should now show three plants, a $68 Monstera subtotal and $110 overall. Remove the fig and the total returns to $68.

## Source files

| File | Responsibility |
| --- | --- |
| [AboutUs.jsx](src/AboutUs.jsx) | Nursery story in English and Spanish |
| [App.css](src/App.css) | Landing page background and responsive layout |
| [App.jsx](src/App.jsx) | Home page, navigation between views and dialogs |
| [CartSlice.jsx](src/CartSlice.jsx) | Cart actions, reducer and selectors |
| [ProductList.jsx](src/ProductList.jsx) | Plant data, navigation bar, filters and add buttons |
| [CartItem.jsx](src/CartItem.jsx) | Quantities, removal, totals and checkout preview |
| [main.jsx](src/main.jsx) | Redux store and local storage |
| [cart.test.js](tests/cart.test.js) | Node test suite |

The greenhouse and plant illustrations were generated for this project and are bundled locally. The fonts are DM Sans and Fraunces, supplied by Fontsource.
