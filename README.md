# Cart & Clover

Build a complete, fully functional online shopping cart web app with a modern, responsive design (works on mobile and desktop). Use React with TypeScript and Tailwind CSS. Everything must work end to end, not just be a static design.



PAGES AND FEATURES



1. Home page

- Modern storefront with a hero banner, a product grid, and a header with navigation (Shop, Orders, Cart with item-count badge).



2. Product listing

- Each product card shows an image, name, category, short description, price, and stock left.

- Seed at least 12 products across 4 categories (e.g., Electronics, Fashion, Home, Sports). Use real-looking Unsplash image URLs or emoji fallbacks.

- Show "Out of stock" and disable the add button when stock is 0.



3. Search and filter

- Text search across product name, category, and description.

- Category dropdown filter.

- Sort dropdown: Featured, Price low to high, Price high to low, Name A-Z.

- Results update instantly as the user types or changes a filter. Show a "no products found" message when nothing matches.



4. Add to cart

- "Add to cart" button on each product. If the item is already in the cart, the button reads "Add one more".

- Show a toast notification on success or error (e.g., "Only 3 left").

- Prevent adding more than the available stock.



5. Cart page

- List each item with image, name, unit price, quantity, and line subtotal.

- Increase and decrease buttons for quantity. Decreasing to 0 removes the item. Disable "+" at max stock.

- Remove button per item.

- Summary panel with item count, subtotal, and total, updated automatically on every change.

- Empty-cart state with a "Continue shopping" button.

- Cart contents must persist after a page refresh (use localStorage).



6. Checkout page

- Form with customer full name, email (validated), and shipping address (all required).

- Simulated payment section with a card number field (13 to 19 digits, spaces allowed). Show a hint: "Use 4242 4242 4242 4242 to approve. Card numbers ending in 0002 are declined."

- Pay button shows a "Processing payment…" state for about 1.5 seconds, then either succeeds or fails.

- Order summary beside the form listing the items and total.

- On success: reduce product stock, clear the cart, create the order, and redirect to the confirmation page. On decline: show an error and keep the cart intact.



7. Order confirmation page

- Thank-you message, order ID (format ORD-XXXXXXXX), payment reference, list of purchased items with quantities and prices, total paid, shipping address, and buttons for "Order history" and "Keep shopping".



8. Order history page

- Asks for the customer's email and shows all orders placed with that email, newest first.

- Each order row shows order ID, date, item count, and total. Clicking a row opens its confirmation page.



DATA STRUCTURE AND STATE

- Keep all application state in a central store (React Context with useReducer, or Zustand). Persist cart, orders, and the last-used email to localStorage so data survives refreshes.

- Use a Map keyed by product ID for cart line items, a Set for unique categories, and an array of orders plus a lookup by order ID and a grouping by customer email. Describe these choices in code comments.

- Stock is decremented only on successful checkout and never goes below zero.



DESIGN

- Clean, modern look: rounded cards, soft shadows, indigo primary color, generous spacing.

- Fully responsive: a multi-column product grid on desktop, a 1 to 2 column grid on mobile, and a cart layout that stacks on small screens.

- Smooth hover effects and transitions, accessible buttons and form labels.



CODE QUALITY

- Split code into components (ProductCard, ProductGrid, SearchFilterBar, CartItem, CartSummary, CheckoutForm, OrderConfirmation, OrderHistory, Header, Toast) and separate files for types, data, store, and utilities.

- Validate all inputs and show clear error messages.

- No placeholder or "coming soon" features. Every button must do something.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/35bbdab1-e0d1-497a-a866-0b75b61ac97c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
