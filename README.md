# ShopKart — Frontend E-commerce Demo

A responsive Amazon.in-inspired demo storefront built with **HTML5, CSS3 and Vanilla JavaScript** only.

## Run locally
1. Extract the ZIP folder.
2. Open `ecommerce-website` in VS Code.
3. Open `index.html` with the Live Server extension, or open it directly in a modern browser.
4. Internet access is recommended for Google Fonts and remote Unsplash product images.

## Included
- Homepage with category cards, hero carousel, featured products and best sellers
- Product listing with category, brand, price, rating and stock filters
- Sorting by featured/popularity, price, rating and discount
- Product detail page with sample variations, specifications and quantity control
- Shopping cart with quantity changes, remove, totals and localStorage persistence
- Wishlist with localStorage persistence
- Checkout form validation and simulated payment selection
- Demo order confirmation with generated order reference
- Responsive desktop, tablet and mobile layouts
- 36 sample products across 9+ categories

## Pages
- `index.html` — homepage
- `products.html` — catalogue and filters
- `product-details.html?id=1` — product detail (product ID in URL)
- `cart.html` — shopping cart
- `wishlist.html` — saved products
- `checkout.html` — demo checkout
- `order-success.html` — last demo order confirmation

## Important limitations
This is a **frontend-only demonstration**. Cart, wishlist and last demo order are stored in the browser's localStorage. There is no database, real user authentication, inventory synchronisation, order fulfilment or payment gateway. Payment choices are UI-only; do not enter actual payment credentials. Product prices, stock, ratings, delivery details and reviews are sample data.

## Customising
- Edit product data in `js/data.js`.
- Replace image URLs with your own product images.
- Update colours and typography in `css/style.css`.
- Update category labels in `js/data.js`.
