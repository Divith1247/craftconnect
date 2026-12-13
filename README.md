# CraftConnect — Indian Handicraft Storytelling Marketplace

A responsive React + Vite student project that promotes Indian handicrafts through product stories, origin/art details, video slots and a demo shopping cart.

## Features
- Homepage with promotional storytelling sections
- Catalogue of 12 Indian handicraft products
- Search and category filters
- Individual product pages with origin, art form, materials, artisan tradition, technique and story
- Product video embed slots (YouTube)
- Add to cart, quantity controls, remove item and persistent cart (localStorage)
- Demo checkout and local order confirmation (localStorage)
- Responsive mobile navigation and layouts

## Run locally

1. Install Node.js (18 or newer recommended).
2. Open a terminal in this folder.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Add the real product videos

The site is ready to embed YouTube videos. For each product:

1. Find a suitable video that shows the actual craft or making process. Prefer artisan, government, museum or credible craft-documentary sources. Check that you have permission to embed/use it for your presentation.
2. Open the YouTube video and copy its ID. For `https://www.youtube.com/watch?v=VIDEO_ID`, the ID is the part after `v=`.
3. Open `src/data/products.js` and replace the empty `videoId: ''` for that product with the ID, e.g. `videoId: 'VIDEO_ID_HERE'`.
4. Save. The product page will show the embedded video automatically.

Until an ID is added, the product page displays a branded video-story panel with a button that opens a YouTube search for that specific craft. This avoids embedding unrelated sample footage.

## Product data and images

All 12 products are stored in `src/data/products.js`. Edit names, descriptions, prices, images, origin details and video IDs there. Current product prices are illustrative demo prices, not verified seller quotations. Product images are remote image URLs and require an internet connection.

## Cart and checkout behaviour

- Cart contents are saved in browser localStorage.
- Checkout validates customer details and records a demo order in localStorage under `craftconnect-orders`.
- No payment gateway, real inventory, shipping service, backend or real order dispatch is connected.
- This is suitable for a frontend college demonstration. For a production store, connect a backend/database and payment provider before accepting real orders.

## Main folders

```text
src/
  components/   Header, Footer, ProductCard, VideoStory
  context/      CartContext
  data/         products.js
  pages/        Home, Collection, Product, Cart, Checkout, About
  main.jsx
  styles.css
```

## Presentation demo flow

1. Home page: introduce the concept and purpose.
2. Explore crafts: show 12 products and category/search filters.
3. Product story: open Channapatna toys or Bidriware and explain origin, art type, material and technique; play the embedded video after adding its ID.
4. Add to cart: add one or two products and change quantity.
5. Checkout: enter sample details and place a demo order.
6. Explain that the cart and demo order are stored locally and no payment is taken.
