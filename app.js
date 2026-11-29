// CampusBite Canteen Food Ordering System — Expanded 24-Item Menu

const MENU_ITEMS = [
  // Breakfast (5)
  {
    id: "item-1",
    name: "Masala Dosa",
    category: "Breakfast",
    price: 70,
    isVeg: true,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 10,
    prepTime: "10 min",
    serving: "Serves 1",
    tag: "Popular",
    image: "images/masala-dosa.jpg",
    description: "Crispy fermented crepe stuffed with spiced potato masala, coconut chutney & hot sambar."
  },
  {
    id: "item-2",
    name: "Idli Sambar (3 pcs)",
    category: "Breakfast",
    price: 50,
    isVeg: true,
    bestseller: false,
    rating: "4.6",
    prepMinutes: 5,
    prepTime: "5 min",
    serving: "3 pcs",
    tag: "Light",
    image: "images/idli-sambar.jpg",
    description: "Steamed fluffy rice cakes served piping hot with lentil sambar and twin chutneys."
  },
  {
    id: "item-3",
    name: "Paneer Paratha & Curd",
    category: "Breakfast",
    price: 85,
    isVeg: true,
    bestseller: true,
    rating: "4.7",
    prepMinutes: 12,
    prepTime: "12 min",
    serving: "1 Jumbo",
    tag: "Filling",
    image: "images/paneer-paratha.jpg",
    description: "Whole-wheat stuffed flatbread with grated cottage cheese, butter & cool curd."
  },
  {
    id: "item-15",
    name: "Kanda Aloo Poha",
    category: "Breakfast",
    price: 40,
    isVeg: true,
    bestseller: false,
    rating: "4.5",
    prepMinutes: 5,
    prepTime: "5 min",
    serving: "1 Bowl",
    tag: "Morning Hit",
    image: "images/kanda-poha.jpg",
    description: "Fluffy flattened rice tempered with mustard seeds, onions, peanuts, sev & fresh lemon."
  },
  {
    id: "item-16",
    name: "Masala Bread Omelette",
    category: "Breakfast",
    price: 60,
    isVeg: false,
    bestseller: true,
    rating: "4.7",
    prepMinutes: 7,
    prepTime: "7 min",
    serving: "2 Eggs",
    tag: "Protein Boost",
    image: "images/bread-omelette.jpg",
    description: "Two-egg masala omelette folded into butter-toasted bread slices with green chili & coriander."
  },

  // Meals & Combos (6)
  {
    id: "item-4",
    name: "Veg Executive Thali",
    category: "Meals",
    price: 130,
    isVeg: true,
    bestseller: true,
    rating: "4.9",
    prepMinutes: 12,
    prepTime: "12 min",
    serving: "Full Meal",
    tag: "Best Value",
    image: "images/veg-thali.jpg",
    description: "Dal tadka, seasonal sabzi, paneer curry, 3 rotis, jeera rice, salad & gulab jamun."
  },
  {
    id: "item-5",
    name: "Chicken Biryani Bowl",
    category: "Meals",
    price: 160,
    isVeg: false,
    bestseller: true,
    rating: "4.9",
    prepMinutes: 15,
    prepTime: "15 min",
    serving: "450g + Raita",
    tag: "Chef's Pick",
    image: "images/chicken-biryani.jpg",
    description: "Aromatic saffron basmati rice layered with marinated spiced chicken, served with cool raita."
  },
  {
    id: "item-6",
    name: "Chole Bhature",
    category: "Meals",
    price: 95,
    isVeg: true,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 10,
    prepTime: "10 min",
    serving: "2 Bhature",
    tag: "Campus Hit",
    image: "images/chole-bhature.jpg",
    description: "Slow-simmered Amritsari chickpeas paired with two golden puffy bhature & pickled onions."
  },
  {
    id: "item-17",
    name: "Home-Style Rajma Chawal",
    category: "Meals",
    price: 90,
    isVeg: true,
    bestseller: false,
    rating: "4.6",
    prepMinutes: 8,
    prepTime: "8 min",
    serving: "Full Bowl",
    tag: "Comfort Food",
    image: "images/rajma-chawal.jpg",
    description: "Slow-cooked Punjabi red kidney bean curry ladled over fragrant steamed jeera rice."
  },
  {
    id: "item-18",
    name: "Paneer Butter Masala & Naan",
    category: "Meals",
    price: 145,
    isVeg: true,
    bestseller: false,
    rating: "4.8",
    prepMinutes: 14,
    prepTime: "14 min",
    serving: "2 Butter Naan",
    tag: "Rich Gravy",
    image: "images/paneer-butter-masala.jpg",
    description: "Soft paneer cubes simmered in velvety tomato-cashew makhani gravy with 2 tandoori butter naan."
  },
  {
    id: "item-7",
    name: "Egg Fried Rice & Manchurian",
    category: "Meals",
    price: 135,
    isVeg: false,
    bestseller: false,
    rating: "4.6",
    prepMinutes: 12,
    prepTime: "12 min",
    serving: "Combo",
    tag: "Indo-Chinese",
    image: "images/egg-fried-rice.jpg",
    description: "Wok-tossed egg fried rice paired with crispy veg Manchurian balls in savory dark sauce."
  },

  // Snacks (6)
  {
    id: "item-8",
    name: "Crispy Samosa (2 pcs)",
    category: "Snacks",
    price: 35,
    isVeg: true,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 4,
    prepTime: "4 min",
    serving: "2 pcs",
    tag: "Quick Bite",
    image: "images/samosa.jpg",
    description: "Golden pastry triangles stuffed with spiced potatoes & peas, mint & tamarind chutneys."
  },
  {
    id: "item-19",
    name: "Mumbai Butter Pav Bhaji",
    category: "Snacks",
    price: 85,
    isVeg: true,
    bestseller: true,
    rating: "4.9",
    prepMinutes: 9,
    prepTime: "9 min",
    serving: "2 Pav",
    tag: "Sizzling",
    image: "images/pav-bhaji.jpg",
    description: "Spiced mashed vegetable bhaji topped with melting butter, served with 2 toasted pav & lime."
  },
  {
    id: "item-20",
    name: "Steamed Veg Momos (6 pcs)",
    category: "Snacks",
    price: 70,
    isVeg: true,
    bestseller: true,
    rating: "4.7",
    prepMinutes: 7,
    prepTime: "7 min",
    serving: "6 pcs",
    tag: "Hot & Spicy",
    image: "images/veg-momos.jpg",
    description: "Delicate steamed dumplings stuffed with crunchy garden veggies & served with fiery red chutney."
  },
  {
    id: "item-9",
    name: "Grilled Cheese Sandwich",
    category: "Snacks",
    price: 75,
    isVeg: true,
    bestseller: false,
    rating: "4.6",
    prepMinutes: 8,
    prepTime: "8 min",
    serving: "2 Halves",
    tag: "Cheesy",
    image: "images/grilled-sandwich.jpg",
    description: "Three-layer toasted sandwich loaded with melted mozzarella, sweet corn & herb mayo."
  },
  {
    id: "item-10",
    name: "Chicken Kathi Roll",
    category: "Snacks",
    price: 110,
    isVeg: false,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 10,
    prepTime: "10 min",
    serving: "1 Roll",
    tag: "High Protein",
    image: "images/chicken-kathi-roll.jpg",
    description: "Flaky paratha wrapped around smoky chicken tikka, crunchy onions & tangy mint sauce."
  },
  {
    id: "item-11",
    name: "Peri-Peri Masala Fries",
    category: "Snacks",
    price: 65,
    isVeg: true,
    bestseller: false,
    rating: "4.5",
    prepMinutes: 6,
    prepTime: "6 min",
    serving: "Regular",
    tag: "Crispy",
    image: "images/peri-peri-fries.jpg",
    description: "Crunchy golden potato fries dusted with tangy peri-peri spice mix & creamy dip."
  },

  // Beverages (4)
  {
    id: "item-12",
    name: "Masala Cutting Chai",
    category: "Beverages",
    price: 20,
    isVeg: true,
    bestseller: true,
    rating: "4.9",
    prepMinutes: 3,
    prepTime: "3 min",
    serving: "150 ml",
    tag: "Hot",
    image: "images/masala-chai.jpg",
    description: "Freshly brewed ginger & crushed cardamom milk tea served steaming in a classic glass."
  },
  {
    id: "item-13",
    name: "Iced Cold Coffee",
    category: "Beverages",
    price: 65,
    isVeg: true,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 4,
    prepTime: "4 min",
    serving: "300 ml",
    tag: "Chilled",
    image: "images/cold-coffee.jpg",
    description: "Creamy blended espresso over ice, topped with frothy foam and chocolate drizzle."
  },
  {
    id: "item-14",
    name: "Fresh Mango Lassi",
    category: "Beverages",
    price: 55,
    isVeg: true,
    bestseller: false,
    rating: "4.7",
    prepMinutes: 4,
    prepTime: "4 min",
    serving: "300 ml",
    tag: "Refreshing",
    image: "images/mango-lassi.jpg",
    description: "Thick churned yogurt smoothie blended with sweet Alphonso mango pulp."
  },
  {
    id: "item-21",
    name: "Fresh Lime Soda (Sweet/Salt)",
    category: "Beverages",
    price: 35,
    isVeg: true,
    bestseller: false,
    rating: "4.5",
    prepMinutes: 3,
    prepTime: "3 min",
    serving: "300 ml",
    tag: "Cooler",
    image: "images/fresh-lime-soda.jpg",
    description: "Sparkling chilled soda mixed with freshly squeezed lime, black salt & mint leaves."
  },

  // Desserts (3)
  {
    id: "item-22",
    name: "Warm Gulab Jamun (2 pcs)",
    category: "Desserts",
    price: 45,
    isVeg: true,
    bestseller: true,
    rating: "4.8",
    prepMinutes: 3,
    prepTime: "3 min",
    serving: "2 pcs",
    tag: "Sweet Treat",
    image: "images/gulab-jamun.jpg",
    description: "Melt-in-mouth khoya dumplings soaked in warm cardamom & rose-scented sugar syrup."
  },
  {
    id: "item-23",
    name: "Fudge Chocolate Brownie",
    category: "Desserts",
    price: 75,
    isVeg: true,
    bestseller: false,
    rating: "4.7",
    prepMinutes: 4,
    prepTime: "4 min",
    serving: "1 Square",
    tag: "Bakery Fresh",
    image: "images/chocolate-brownie.jpg",
    description: "Rich dark-chocolate walnut brownie warmed slightly for a gooey fudgy center."
  },
  {
    id: "item-24",
    name: "Saffron Rasmalai (2 pcs)",
    category: "Desserts",
    price: 65,
    isVeg: true,
    bestseller: false,
    rating: "4.8",
    prepMinutes: 3,
    prepTime: "3 min",
    serving: "2 pcs",
    tag: "Chilled Mithai",
    image: "images/rasmalai.jpg",
    description: "Soft cottage cheese patties soaked in chilled saffron-pistachio sweetened milk."
  }
];

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "Breakfast", label: "Breakfast" },
  { key: "Meals", label: "Meals & Combos" },
  { key: "Snacks", label: "Snacks" },
  { key: "Beverages", label: "Beverages" },
  { key: "Desserts", label: "Desserts" }
];

const QUICK_PICK_IDS = ["item-4", "item-19", "item-13"];
const TAX_RATE = 0.05;
const TAKEAWAY_PACKAGING_FEE = 10;
const PROMO_CODE = "CAMPUS10";
const PROMO_DISCOUNT_RATE = 0.1;
const PROMO_MIN_SUBTOTAL = 100;
const STORAGE_KEY_HISTORY = "campusbite_order_history_v1";

// Application State
const state = {
  cart: {}, // { itemId: quantity }
  selectedCategory: "all",
  searchQuery: "",
  vegOnly: false,
  bestsellerOnly: false,
  sortBy: "recommended",
  orderType: "Dine-In",
  promoApplied: false,
  orderHistory: loadOrderHistory()
};

// DOM Elements
const quickPicksContainer = document.getElementById("quickPicksContainer");
const quickPromoBtn = document.getElementById("quickPromoBtn");
const menuSectionsContainer = document.getElementById("menuSectionsContainer");
const menuResultCount = document.getElementById("menuResultCount");
const emptyMenuState = document.getElementById("emptyMenuState");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const vegOnlyToggle = document.getElementById("vegOnlyToggle");
const bestsellerToggle = document.getElementById("bestsellerToggle");
const categoryTabs = document.getElementById("categoryTabs");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartItemBadge = document.getElementById("cartItemBadge");
const clearCartBtn = document.getElementById("clearCartBtn");
const promoBox = document.getElementById("promoBox");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoFeedback = document.getElementById("promoFeedback");

const billSummary = document.getElementById("billSummary");
const billSubtotalEl = document.getElementById("billSubtotal");
const discountRow = document.getElementById("discountRow");
const billDiscountEl = document.getElementById("billDiscount");
const billTaxEl = document.getElementById("billTax");
const billPackagingEl = document.getElementById("billPackaging");
const packagingRow = document.getElementById("packagingRow");
const billTotalEl = document.getElementById("billTotal");

const headerCartCount = document.getElementById("headerCartCount");
const mobileCartBar = document.getElementById("mobileCartBar");
const mobileCartSummary = document.getElementById("mobileCartSummary");

const orderForm = document.getElementById("orderForm");
const customerNameInput = document.getElementById("customerName");
const studentIdInput = document.getElementById("studentId");
const phoneNumberInput = document.getElementById("phoneNumber");
const tableGroup = document.getElementById("tableGroup");
const tableNumberSelect = document.getElementById("tableNumber");
const paymentMethodSelect = document.getElementById("paymentMethod");
const specialNotesInput = document.getElementById("specialNotes");
const notesCount = document.getElementById("notesCount");
const cartFormError = document.getElementById("cartFormError");

const confirmModal = document.getElementById("confirmModal");
const confirmModalBody = document.getElementById("confirmModalBody");
const finalConfirmBtn = document.getElementById("finalConfirmBtn");

const receiptModal = document.getElementById("receiptModal");
const receiptToken = document.getElementById("receiptToken");
const receiptModalBody = document.getElementById("receiptModalBody");
const printReceiptBtn = document.getElementById("printReceiptBtn");
const newOrderBtn = document.getElementById("newOrderBtn");

const historyBtn = document.getElementById("historyBtn");
const historyCount = document.getElementById("historyCount");
const historyModal = document.getElementById("historyModal");
const historyModalBody = document.getElementById("historyModalBody");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const toastEl = document.getElementById("toast");
let toastTimer = null;

// Utility Helpers
function formatCurrency(amount) {
  return `₹${amount.toFixed(2)}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2400);
}

function loadOrderHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrderHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
}

// Cart & Bill Calculations
function getCartItemsDetailed() {
  return Object.entries(state.cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item || qty <= 0) return null;
      return { ...item, qty, lineTotal: item.price * qty };
    })
    .filter(Boolean);
}

function calculateBill() {
  const items = getCartItemsDetailed();
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const discountEligible = state.promoApplied && subtotal >= PROMO_MIN_SUBTOTAL;
  const discount = discountEligible ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const discountedSubtotal = subtotal - discount;
  const tax = discountedSubtotal * TAX_RATE;
  const packaging =
    items.length > 0 && state.orderType === "Takeaway"
      ? TAKEAWAY_PACKAGING_FEE
      : 0;
  const total = discountedSubtotal + tax + packaging;

  return { items, totalQty, subtotal, discount, discountEligible, tax, packaging, total };
}

// Cart Mutations
function addToCart(itemId) {
  state.cart[itemId] = (state.cart[itemId] || 0) + 1;
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  hideCartBannerError();
  renderMenu();
  renderCart();
  if (item) showToast(`Added ${item.name} to tray`);
}

function updateItemQuantity(itemId, delta) {
  const nextQty = (state.cart[itemId] || 0) + delta;
  if (nextQty <= 0) {
    delete state.cart[itemId];
  } else {
    state.cart[itemId] = nextQty;
  }
  hideCartBannerError();
  renderMenu();
  renderCart();
}

function removeFromCart(itemId) {
  delete state.cart[itemId];
  renderMenu();
  renderCart();
}

function clearCart() {
  state.cart = {};
  state.promoApplied = false;
  promoInput.value = "";
  promoFeedback.textContent = "";
  promoFeedback.className = "promo-feedback";
  renderMenu();
  renderCart();
  showToast("Tray cleared");
}

// Promo Code Logic
function applyPromoCode(codeRaw) {
  const code = codeRaw.trim().toUpperCase();
  const { subtotal } = calculateBill();

  if (!code) {
    state.promoApplied = false;
    promoFeedback.textContent = "Enter CAMPUS10 for 10% student discount.";
    promoFeedback.className = "promo-feedback err";
    renderCart();
    return;
  }

  if (code !== PROMO_CODE) {
    state.promoApplied = false;
    promoFeedback.textContent = "Invalid promo code. Try CAMPUS10.";
    promoFeedback.className = "promo-feedback err";
    renderCart();
    return;
  }

  state.promoApplied = true;
  promoInput.value = PROMO_CODE;
  if (subtotal < PROMO_MIN_SUBTOTAL) {
    promoFeedback.textContent = `Code saved! Add ₹${(PROMO_MIN_SUBTOTAL - subtotal).toFixed(0)} more to unlock 10% off.`;
    promoFeedback.className = "promo-feedback";
  } else {
    promoFeedback.textContent = "CAMPUS10 applied — 10% student discount active!";
    promoFeedback.className = "promo-feedback ok";
    showToast("10% student discount applied!");
  }
  renderCart();
}

// Quick Picks Hero Banner
function renderQuickPicks() {
  const picks = QUICK_PICK_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id)).filter(Boolean);
  quickPicksContainer.innerHTML = picks
    .map(
      (item) => `
      <div class="quick-pick-card">
        <img class="quick-pick-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div class="quick-pick-info">
          <div class="quick-pick-tag">${escapeHtml(item.tag)}</div>
          <div class="quick-pick-name">${escapeHtml(item.name)}</div>
          <div class="quick-pick-bottom">
            <span class="quick-pick-price">${formatCurrency(item.price)}</span>
            <button type="button" class="quick-add-btn" data-quick-add="${item.id}">+ Add</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Category Tabs with Counts
function renderCategoryTabs() {
  const counts = { all: MENU_ITEMS.length };
  MENU_ITEMS.forEach((item) => {
    counts[item.category] = (counts[item.category] || 0) + 1;
  });

  categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const active = state.selectedCategory === cat.key;
    return `
      <button
        type="button"
        class="category-tab ${active ? "active" : ""}"
        data-category="${cat.key}"
        role="tab"
        aria-selected="${active}"
      >
        <span>${escapeHtml(cat.label)}</span>
        <span class="tab-count">${counts[cat.key] || 0}</span>
      </button>
    `;
  }).join("");
}

// Menu Filtering, Sorting & Rendering
function getFilteredMenu() {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      state.selectedCategory === "all" || item.category === state.selectedCategory;
    const matchesVeg = !state.vegOnly || item.isVeg;
    const matchesBestseller = !state.bestsellerOnly || item.bestseller;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query);
    return matchesCategory && matchesVeg && matchesBestseller && matchesQuery;
  });

  if (state.sortBy === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (state.sortBy === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (state.sortBy === "prep-asc") {
    return [...filtered].sort((a, b) => a.prepMinutes - b.prepMinutes);
  }
  return filtered;
}

function createMenuItemCard(item) {
  const qtyInCart = state.cart[item.id] || 0;
  const card = document.createElement("article");
  card.className = "menu-card";

  const actionHtml =
    qtyInCart > 0
      ? `
        <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
          <span class="qty-value">${qtyInCart}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
        </div>
      `
      : `
        <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${item.id}">
          + Add
        </button>
      `;

  card.innerHTML = `
    <div class="menu-card-media">
      <img
        class="menu-card-img"
        src="${escapeHtml(item.image)}"
        alt="${escapeHtml(item.name)}"
        loading="lazy"
      />
      <span class="menu-tag">${escapeHtml(item.tag)}</span>
      <span class="diet-badge ${item.isVeg ? "" : "nonveg"}" title="${item.isVeg ? "Vegetarian" : "Non-Vegetarian"}"></span>
      <div class="media-bottom-bar">
        <span>⏱ ${escapeHtml(item.prepTime)}</span>
        <span class="rating-pill">★ ${escapeHtml(item.rating)}</span>
      </div>
    </div>
    <div class="menu-card-body">
      <div class="menu-card-meta">
        <span>${escapeHtml(item.category)}</span>
        <span>${escapeHtml(item.serving)}</span>
      </div>
      <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
      <p class="menu-card-desc">${escapeHtml(item.description)}</p>
      <div class="menu-card-footer">
        <span class="menu-price">${formatCurrency(item.price)}</span>
        ${actionHtml}
      </div>
    </div>
  `;

  return card;
}

function renderMenu() {
  const filtered = getFilteredMenu();
  menuSectionsContainer.innerHTML = "";
  menuResultCount.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} freshly cooked items`;

  if (filtered.length === 0) {
    menuSectionsContainer.classList.add("hidden");
    emptyMenuState.classList.remove("hidden");
    return;
  }

  menuSectionsContainer.classList.remove("hidden");
  emptyMenuState.classList.add("hidden");

  const shouldGroupByCategory =
    state.selectedCategory === "all" &&
    state.sortBy === "recommended" &&
    !state.searchQuery.trim();

  if (shouldGroupByCategory) {
    CATEGORIES.filter((c) => c.key !== "all").forEach((cat) => {
      const catItems = filtered.filter((item) => item.category === cat.key);
      if (catItems.length === 0) return;

      const section = document.createElement("section");
      section.className = "menu-category-group";

      const heading = document.createElement("div");
      heading.className = "menu-category-heading";
      heading.innerHTML = `<h3>${escapeHtml(cat.label)}</h3><span>${catItems.length} ${catItems.length === 1 ? "dish" : "dishes"}</span>`;

      const grid = document.createElement("div");
      grid.className = "menu-grid";
      catItems.forEach((item) => grid.appendChild(createMenuItemCard(item)));

      section.appendChild(heading);
      section.appendChild(grid);
      menuSectionsContainer.appendChild(section);
    });
  } else {
    const grid = document.createElement("div");
    grid.className = "menu-grid";
    filtered.forEach((item) => grid.appendChild(createMenuItemCard(item)));
    menuSectionsContainer.appendChild(grid);
  }
}

// Cart Rendering
function renderCart() {
  const { items, totalQty, subtotal, discount, discountEligible, tax, packaging, total } = calculateBill();

  cartItemBadge.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
  headerCartCount.textContent = String(totalQty);

  if (items.length === 0) {
    clearCartBtn.classList.add("hidden");
    promoBox.classList.add("hidden");
    billSummary.classList.add("hidden");
    mobileCartBar.classList.add("hidden");
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">🍽️</div>
        <p><strong>Your tray is empty</strong></p>
        <p>Add dishes from the menu to start your order.</p>
      </div>
    `;
    return;
  }

  clearCartBtn.classList.remove("hidden");
  promoBox.classList.remove("hidden");
  billSummary.classList.remove("hidden");
  mobileCartBar.classList.remove("hidden");
  mobileCartSummary.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"} • ${formatCurrency(total)}`;

  if (state.promoApplied) {
    if (discountEligible) {
      promoFeedback.textContent = "CAMPUS10 applied — 10% student discount active!";
      promoFeedback.className = "promo-feedback ok";
    } else {
      promoFeedback.textContent = `Add ₹${(PROMO_MIN_SUBTOTAL - subtotal).toFixed(0)} more to unlock CAMPUS10 (10% off).`;
      promoFeedback.className = "promo-feedback";
    }
  }

  cartItemsContainer.innerHTML = items
    .map(
      (item) => `
      <div class="cart-item">
        <img class="cart-item-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${escapeHtml(item.name)}</div>
          <div class="cart-item-unit">${formatCurrency(item.price)} each</div>
        </div>
        <div class="qty-stepper" aria-label="Cart quantity for ${escapeHtml(item.name)}">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease ${escapeHtml(item.name)}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase ${escapeHtml(item.name)}">+</button>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-subtotal">${formatCurrency(item.lineTotal)}</span>
          <button type="button" class="remove-item-btn" data-action="remove" data-id="${item.id}" title="Remove item" aria-label="Remove ${escapeHtml(item.name)}">&times;</button>
        </div>
      </div>
    `
    )
    .join("");

  billSubtotalEl.textContent = formatCurrency(subtotal);
  discountRow.classList.toggle("hidden", !discountEligible);
  billDiscountEl.textContent = `-${formatCurrency(discount)}`;
  billTaxEl.textContent = formatCurrency(tax);
  billPackagingEl.textContent = formatCurrency(packaging);
  packagingRow.classList.toggle("hidden", state.orderType !== "Takeaway");
  billTotalEl.textContent = formatCurrency(total);
}

// Form Validation
const validators = {
  customerName(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
    if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
      return "Name should contain only letters and spaces.";
    }
    return "";
  },
  studentId(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your Student or Staff ID.";
    if (!/^[a-zA-Z0-9-]{4,16}$/.test(trimmed)) {
      return "Use 4–16 alphanumeric characters (e.g., CS2024015).";
    }
    return "";
  },
  phoneNumber(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter a 10-digit mobile number.";
    if (!/^[6-9]\d{9}$/.test(trimmed)) {
      return "Enter a valid 10-digit mobile number starting with 6–9.";
    }
    return "";
  },
  tableNumber(value) {
    if (state.orderType === "Dine-In" && !value) {
      return "Select a table or pickup counter.";
    }
    return "";
  }
};

function setFieldValidationState(inputEl, errorEl, errorMessage) {
  if (errorMessage) {
    inputEl.classList.add("invalid");
    inputEl.classList.remove("valid");
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = errorMessage;
    return false;
  }
  inputEl.classList.remove("invalid");
  inputEl.classList.add("valid");
  inputEl.setAttribute("aria-invalid", "false");
  errorEl.textContent = "";
  return true;
}

function validateField(fieldName) {
  const map = {
    customerName: [customerNameInput, document.getElementById("customerNameError")],
    studentId: [studentIdInput, document.getElementById("studentIdError")],
    phoneNumber: [phoneNumberInput, document.getElementById("phoneNumberError")],
    tableNumber: [tableNumberSelect, document.getElementById("tableNumberError")]
  };
  const pair = map[fieldName];
  if (!pair) return true;
  const [inputEl, errorEl] = pair;
  const msg = validators[fieldName](inputEl.value);
  return setFieldValidationState(inputEl, errorEl, msg);
}

function hideCartBannerError() {
  cartFormError.textContent = "";
  cartFormError.classList.add("hidden");
}

function validateOrderForm() {
  const { items } = calculateBill();
  let isValid = true;

  ["customerName", "studentId", "phoneNumber", "tableNumber"].forEach((field) => {
    if (!validateField(field)) isValid = false;
  });

  if (items.length === 0) {
    cartFormError.textContent = "Your tray is empty. Please add at least one menu item before placing an order.";
    cartFormError.classList.remove("hidden");
    isValid = false;
  } else {
    hideCartBannerError();
  }

  return isValid;
}

function getCustomerFormData() {
  return {
    name: customerNameInput.value.trim(),
    studentId: studentIdInput.value.trim().toUpperCase(),
    phone: phoneNumberInput.value.trim(),
    orderType: state.orderType,
    tableOrCounter:
      state.orderType === "Dine-In" ? tableNumberSelect.value : "Takeaway Counter",
    paymentMethod: paymentMethodSelect.value,
    notes: specialNotesInput.value.trim()
  };
}

// Modals: Order Summary, Confirm Popup & Receipt
function openModal(modalEl) {
  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
  modalEl.classList.add("hidden");
  const anyOpen = document.querySelector(".modal-backdrop:not(.hidden)");
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

function buildOrderSummaryMarkup(customer, bill) {
  const itemsMarkup = bill.items
    .map(
      (item) => `
      <li class="summary-item-row">
        <span>${item.qty} × ${escapeHtml(item.name)}</span>
        <strong>${formatCurrency(item.lineTotal)}</strong>
      </li>
    `
    )
    .join("");

  return `
    <div class="summary-box">
      <h4 class="summary-box-title">Customer &amp; Pickup Details</h4>
      <div class="summary-grid">
        <div class="summary-field"><span>Name</span><strong>${escapeHtml(customer.name)}</strong></div>
        <div class="summary-field"><span>Student / Staff ID</span><strong>${escapeHtml(customer.studentId)}</strong></div>
        <div class="summary-field"><span>Phone</span><strong>${escapeHtml(customer.phone)}</strong></div>
        <div class="summary-field"><span>Order Type</span><strong>${escapeHtml(customer.orderType)} (${escapeHtml(customer.tableOrCounter)})</strong></div>
        <div class="summary-field"><span>Payment Mode</span><strong>${escapeHtml(customer.paymentMethod)}</strong></div>
        ${
          customer.notes
            ? `<div class="summary-field"><span>Notes</span><strong>${escapeHtml(customer.notes)}</strong></div>`
            : ""
        }
      </div>
    </div>

    <div class="summary-box">
      <h4 class="summary-box-title">Order Summary (${bill.totalQty} ${bill.totalQty === 1 ? "item" : "items"})</h4>
      <ul class="summary-items-list">${itemsMarkup}</ul>
      <div class="bill-summary" style="margin-top: 12px;">
        <div class="bill-row"><span>Subtotal</span><span>${formatCurrency(bill.subtotal)}</span></div>
        ${
          bill.discountEligible
            ? `<div class="bill-row discount-row"><span>Student Discount (CAMPUS10)</span><span>-${formatCurrency(bill.discount)}</span></div>`
            : ""
        }
        <div class="bill-row"><span>GST (5%)</span><span>${formatCurrency(bill.tax)}</span></div>
        ${
          bill.packaging > 0
            ? `<div class="bill-row"><span>Parcel Packaging</span><span>${formatCurrency(bill.packaging)}</span></div>`
            : ""
        }
        <div class="bill-divider"></div>
        <div class="bill-row bill-total"><span>Total Payable</span><span>${formatCurrency(bill.total)}</span></div>
      </div>
    </div>
  `;
}

function openConfirmSummaryPopup() {
  const customer = getCustomerFormData();
  const bill = calculateBill();
  confirmModalBody.innerHTML = buildOrderSummaryMarkup(customer, bill);
  openModal(confirmModal);
}

function generateOrderToken() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `#CB-${num}`;
}

function finalizeOrder() {
  const customer = getCustomerFormData();
  const bill = calculateBill();
  const token = generateOrderToken();
  const timestamp = new Date().toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short"
  });

  const orderRecord = {
    token,
    timestamp,
    customer,
    items: bill.items.map(({ name, qty, lineTotal }) => ({ name, qty, lineTotal })),
    totalQty: bill.totalQty,
    total: bill.total
  };

  state.orderHistory.unshift(orderRecord);
  state.orderHistory = state.orderHistory.slice(0, 10);
  saveOrderHistory(state.orderHistory);
  updateHistoryBadge();

  closeModal(confirmModal);

  receiptToken.textContent = token;
  receiptModalBody.innerHTML = `
    <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">
      Placed on <strong>${escapeHtml(timestamp)}</strong> • Estimated prep time: <strong>10–15 mins</strong>. Please show this token at the counter.
    </p>
    ${buildOrderSummaryMarkup(customer, bill)}
  `;
  openModal(receiptModal);

  state.cart = {};
  state.promoApplied = false;
  promoInput.value = "";
  promoFeedback.textContent = "";
  renderMenu();
  renderCart();
}

function updateHistoryBadge() {
  historyCount.textContent = String(state.orderHistory.length);
}

function renderHistoryModal() {
  if (state.orderHistory.length === 0) {
    historyModalBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">🧾</div>
        <p><strong>No recent orders yet</strong></p>
        <p>Your confirmed order tokens will appear here.</p>
      </div>
    `;
    clearHistoryBtn.classList.add("hidden");
    return;
  }

  clearHistoryBtn.classList.remove("hidden");
  historyModalBody.innerHTML = state.orderHistory
    .map(
      (ord) => `
      <div class="history-card">
        <div class="history-top">
          <strong>${escapeHtml(ord.token)} • ${escapeHtml(ord.customer.name)}</strong>
          <strong>${formatCurrency(ord.total)}</strong>
        </div>
        <div class="history-meta">
          ${escapeHtml(ord.timestamp)} • ${escapeHtml(ord.customer.orderType)} (${escapeHtml(ord.customer.tableOrCounter)})
        </div>
        <div class="history-meta" style="margin-top:4px;">
          ${ord.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(", ")}
        </div>
      </div>
    `
    )
    .join("");
}

// Event Listeners
quickPicksContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-quick-add]");
  if (!btn) return;
  addToCart(btn.dataset.quickAdd);
});

quickPromoBtn.addEventListener("click", () => {
  applyPromoCode(PROMO_CODE);
  if (Object.keys(state.cart).length === 0) {
    showToast("CAMPUS10 saved — add ₹100+ of dishes to unlock 10% off!");
  }
});

applyPromoBtn.addEventListener("click", () => {
  applyPromoCode(promoInput.value);
});

menuSectionsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === "add") addToCart(id);
  if (action === "inc") updateItemQuantity(id, 1);
  if (action === "dec") updateItemQuantity(id, -1);
});

cartItemsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === "inc") updateItemQuantity(id, 1);
  if (action === "dec") updateItemQuantity(id, -1);
  if (action === "remove") removeFromCart(id);
});

clearCartBtn.addEventListener("click", clearCart);

categoryTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".category-tab");
  if (!tab) return;
  state.selectedCategory = tab.dataset.category;
  renderCategoryTabs();
  renderMenu();
});

searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
});

sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderMenu();
});

vegOnlyToggle.addEventListener("change", (e) => {
  state.vegOnly = e.target.checked;
  renderMenu();
});

bestsellerToggle.addEventListener("change", (e) => {
  state.bestsellerOnly = e.target.checked;
  renderMenu();
});

resetFiltersBtn.addEventListener("click", () => {
  state.selectedCategory = "all";
  state.searchQuery = "";
  state.vegOnly = false;
  state.bestsellerOnly = false;
  state.sortBy = "recommended";
  searchInput.value = "";
  sortSelect.value = "recommended";
  vegOnlyToggle.checked = false;
  bestsellerToggle.checked = false;
  renderCategoryTabs();
  renderMenu();
});

// Order Type radio toggle
orderForm.querySelectorAll('input[name="orderType"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    state.orderType = e.target.value;
    const isDineIn = state.orderType === "Dine-In";
    tableGroup.classList.toggle("hidden", !isDineIn);
    if (!isDineIn) {
      tableNumberSelect.classList.remove("invalid", "valid");
      document.getElementById("tableNumberError").textContent = "";
    }
    renderCart();
  });
});

// Live field validation & numeric guard on phone
phoneNumberInput.addEventListener("input", () => {
  phoneNumberInput.value = phoneNumberInput.value.replace(/\D/g, "").slice(0, 10);
  if (phoneNumberInput.classList.contains("invalid")) validateField("phoneNumber");
});

[
  [customerNameInput, "customerName"],
  [studentIdInput, "studentId"],
  [phoneNumberInput, "phoneNumber"],
  [tableNumberSelect, "tableNumber"]
].forEach(([el, name]) => {
  el.addEventListener("blur", () => validateField(name));
  el.addEventListener("input", () => {
    if (el.classList.contains("invalid")) validateField(name);
  });
});

specialNotesInput.addEventListener("input", () => {
  notesCount.textContent = String(specialNotesInput.value.length);
});

// Form Submit -> Open Summary & Confirmation Popup
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateOrderForm()) {
    const firstInvalid = orderForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  openConfirmSummaryPopup();
});

finalConfirmBtn.addEventListener("click", finalizeOrder);
printReceiptBtn.addEventListener("click", () => window.print());

newOrderBtn.addEventListener("click", () => {
  closeModal(receiptModal);
  orderForm.reset();
  state.orderType = "Dine-In";
  tableGroup.classList.remove("hidden");
  notesCount.textContent = "0";
  orderForm.querySelectorAll(".valid, .invalid").forEach((el) => {
    el.classList.remove("valid", "invalid");
    el.removeAttribute("aria-invalid");
  });
  orderForm.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
  renderCart();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

historyBtn.addEventListener("click", () => {
  renderHistoryModal();
  openModal(historyModal);
});

clearHistoryBtn.addEventListener("click", () => {
  state.orderHistory = [];
  saveOrderHistory([]);
  updateHistoryBadge();
  renderHistoryModal();
  showToast("Order history cleared");
});

// Modal close triggers (buttons, backdrop click, Escape key)
document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.closeModal);
    if (target) closeModal(target);
  });
});

[confirmModal, receiptModal, historyModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    [confirmModal, receiptModal, historyModal].forEach((modal) => {
      if (!modal.classList.contains("hidden")) closeModal(modal);
    });
  }
});

// Initial Render
renderQuickPicks();
renderCategoryTabs();
renderMenu();
renderCart();
updateHistoryBadge();
