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
    image: "images/scoops-sundaes.png",
    imageAlt: "Amul Ice Cream Scoops and Sundaes in waffle cones and bowls",
    whatsappText: "Hi Amul Parlour, I would like to order Amul Ice Cream Scoops & Sundaes.",
    items: [
      { name: "Single Scoop (Choice of Flavour)", price: "₹40" },
      { name: "Double Scoop Waffle Cone", price: "₹75" },
      { name: "Rajbhog / Kesar Pista Scoop", price: "₹55" },
      { name: "Hot Chocolate Fudge Sundae", price: "₹120" }
    ]
  },
  {
    id: "family-packs",
    filterGroup: "family-packs",
    badge: "Party & Home",
    title: "Family Packs & Tubs",
    description:
      "Take home 750ml, 1L, and 2L party tubs in classic Vanilla, Chocolate, Butterscotch, and Kesar Pista.",
    image: "images/family-packs.png",
    imageAlt: "Amul Ice Cream Family Packs and Tubs",
    whatsappText: "Hi Amul Parlour, I would like to order Amul Family Packs & Tubs.",
    items: [
      { name: "Classic Vanilla Tub (750ml)", price: "₹145" },
      { name: "Butterscotch Bliss Tub (750ml)", price: "₹170" },
      { name: "Belgian Chocolate Tub (1L)", price: "₹240" },
      { name: "Rajbhog Gold Family Pack (1L)", price: "₹260" }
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
      { name: "Amul Kool Cafe / Chocolate", price: "₹30" },
      { name: "Thick Belgian Chocolate Shake", price: "₹90" },
      { name: "Mango Alphonso Cream Shake", price: "₹95" }
    ]
  },
  {
    id: "shrikhand-lassi",
    filterGroup: "traditional-dairy",
    badge: "Surat Favourite",
    title: "Shrikhand & Lassi",
    description:
      "Velvety Kesar Mango and Elaichi Shrikhand alongside chilled, frothy Amul Lassi & Masti Chaas.",
    image: "images/shrikhand-lassi.jpg",
    imageAlt: "Traditional Kesar Mango Shrikhand and chilled Lassi",
    whatsappText: "Hi Amul Parlour, I would like to order Shrikhand & Lassi.",
    items: [
      { name: "Amul Mango / Kesar Shrikhand (200g)", price: "₹60" },
      { name: "Amul Elaichi Shrikhand (500g)", price: "₹135" },
      { name: "Chilled Sweet Lassi (200ml)", price: "₹25" },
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
    image: "images/fresh-dairy.jpg",
    imageAlt: "Fresh Amul Butter, Cheese, Paneer, and Milk",
    whatsappText: "Hi Amul Parlour, I would like to order Fresh Amul Dairy items.",
    items: [
      { name: "Amul Pasteurised Butter (100g / 500g)", price: "₹58 / ₹285" },
      { name: "Amul Malai Fresh Paneer (200g)", price: "₹95" },
      { name: "Amul Processed Cheese Cubes / Slices", price: "₹130" },
      { name: "Amul Gold / Taaza Fresh Milk", price: "MRP" }
    ]
  }
];
