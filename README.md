# Amul Parlour Website — Editing Guide

This single-page website is built with clean, dependency-free **HTML, CSS, and JavaScript** so you can update prices, menu items, or store details in seconds.

## Project Files

- `index.html` — Single-page website with menu, services, vision &amp; mission, reviews, and location map.
- `styles.css` — White &amp; Amul Blue theme, layout, responsive mobile design, and typography.
- `menu-data.js` — **Your menu categories, product descriptions, and prices.**
- `script.js` — Renders the menu cards, category filters, mobile menu, and live Open/Closed status.
- `images/` — Generated product and hero images.

---

## How to Edit Prices or Menu Items

All menu items and prices live in **`menu-data.js`**. You do not need to touch `index.html` to update prices.

1. Open `menu-data.js` in any text editor (TextEdit, VS Code, Notepad, etc.).
2. Find the category you want to update (for example, `Amul Ice Cream Scoops & Sundaes`).
3. Edit the `name` or `price` inside the `items` list:

```js
items: [
  { name: "Single Scoop (Choice of Flavour)", price: "₹40" },
  { name: "Double Scoop Waffle Cone", price: "₹75" },
  { name: "Rajbhog / Kesar Pista Scoop", price: "₹55" },
  { name: "Hot Chocolate Fudge Sundae", price: "₹120" }
]
```

4. **To add a new item**, copy one `{ name: "...", price: "₹..." },` line and paste it below. (Keep a comma `,` after every item except the last one.)
5. **To remove an item**, delete its `{ name: "...", price: "₹..." },` line.
6. Save `menu-data.js` and refresh the browser.

---

## How to Update Store Hours, Phone, or Images

- **Phone / WhatsApp number**: Search for `+918866390389` / `918866390389` in `index.html` and `script.js` and replace with the new number.
- **Opening Hours**: Update the text in `index.html` and, if needed, `openMinutes` / `closeMinutes` inside `updateOpenStatusBadge()` in `script.js`.
- **Product Images**: Replace any `.png` file inside the `images/` folder with the same filename (or update the `image:` path in `menu-data.js`).
