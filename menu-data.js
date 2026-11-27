/**
 * Amul Parlour - Menu & Products Data
 * -----------------------------------
 * How to edit:
 * - To change a price: update the `price` value (e.g., "₹40").
 * - To add an item: copy an existing `{ name: "...", price: "₹..." }` line inside `items`.
 * - To remove an item: delete its `{ name: "...", price: "₹..." }` line.
 * - Save this file and refresh the browser to see your updates immediately.
 */

const MENU_CATEGORIES = [
  {
    id: "scoops-sundaes",
    filterGroup: "ice-cream",
    badge: "Most Popular",
    title: "Amul Ice Cream Scoops & Sundaes",
    description:
      "Rich, creamy scoops in waffle cones, cups, and loaded sundaes with chocolate fudge and roasted nuts.",
    image: "images/scoops-sundaes.jpg",
    imageAlt: "Amul Ice Cream Scoops and Sundaes in waffle cones and bowls",
    whatsappText: "Hi Amul Parlour, I would like to order Amul Ice Cream Scoops & Sundaes.",
    items: [
      { name: "Single Scoop (Choice of Flavour)", price: "₹40" },
      { name: "Double Scoop Waffle Cone", price: "₹75" },
      { name: "Rajbhog / Kesar Pista Scoop", price: "₹90" },
      { name: "Vanilla Chocolate Fudge Sundae", price: "₹150" }
    ]
  },
  {
    id: "family-packs",
    filterGroup: "family-packs",
    badge: "Party & Home",
    title: "Family Packs & Tubs",
    description:
      "Take home 750ml, 1L, and 2L party tubs in classic Vanilla, Chocolate, Butterscotch, and Kesar Pista.",
    image: "images/family-pack.jpg",
    imageAlt: "Amul Ice Cream Family Packs and Tubs",
    whatsappText: "Hi Amul Parlour, I would like to order Amul Family Packs & Tubs.",
    items: [
      { name: "Classic Vanilla FP (750ml)", price: "₹115" },
      { name: "Butterscotch Bliss FP (750ml)", price: "₹135" },
      { name: "Chocolate Chips FP (750ml)", price: "₹145" },
      { name: "Rajbhog FP (750ml)", price: "₹190" }
    ]
  },
  {
    id: "kool-milkshakes",
    filterGroup: "beverages",
    badge: "Chilled",
    title: "Amul Kool & Milkshakes",
    description:
      "Ice-cold flavoured milk bottles and thick blended shakes crafted with real Amul milk and cream.",
    image: "images/milkshakes-kool.jpg",
    imageAlt: "Amul Kool bottles and thick creamy milkshakes",
    whatsappText: "Hi Amul Parlour, I would like to order Amul Kool & Milkshakes.",
    items: [
      { name: "Amul Kool Kesar / Badam (180ml)", price: "₹25" },
      { name: "Amul Kool Cafe / Dark Chocolate (180ml)", price: "₹40" },
      { name: "Amul Kool Coco (200ml)", price: "₹35" },
      { name: "Kadhai Doodh (200ml)", price: "₹35" }
    ]
  },
  {
    id: "shrikhand-lassi",
    filterGroup: "traditional-dairy",
    badge: "Surat Favourite",
    title: "Shrikhand & Lassi",
    description:
      "Velvety Kesar Mango and Elaichi Shrikhand alongside chilled, frothy Amul Lassi & Masti Chaas.",
    image: "images/Shrikhand-lassi.png",
    imageAlt: "Traditional Kesar Mango Shrikhand and chilled Lassi",
    whatsappText: "Hi Amul Parlour, I would like to order Shrikhand & Lassi.",
    items: [
      { name: "Amul Mango / Kesar Shrikhand (200g)", price: "₹60" },
      { name: "Amul Elaichi Shrikhand (500g)", price: "₹125" },
      { name: "Chilled Sweet Lassi (250ml)", price: "₹50" },
      { name: "Amul Masti Spiced Chaas", price: "₹15" }
    ]
  },
  {
    id: "fresh-dairy",
    filterGroup: "traditional-dairy",
    badge: "Daily Essentials",
    title: "Fresh Dairy (Butter, Cheese, Paneer, Milk)",
    description:
      "Farm-fresh daily Amul essentials stocked fresh every morning — from golden Butter to soft Malai Paneer.",
    image: "images/fresh-dairy.jpeg",
    imageAlt: "Fresh Amul Butter, Cheese, Paneer, and Milk",
    whatsappText: "Hi Amul Parlour, I would like to order Fresh Amul Dairy items.",
    items: [
      { name: "Amul Pasteurised Butter (100g / 500g)", price: "₹67 / ₹320" },
      { name: "Amul Malai Fresh Paneer (200g)", price: "₹93" },
      { name: "Amul processed cheese Cubes", price: "₹50" },
      { name: "Amul Gold / Taaza Fresh Milk", price: "MRP" }
    ]
  }
];
