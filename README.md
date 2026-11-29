# CampusBite — Canteen Food Ordering System

A responsive frontend web application for campus canteen food ordering, built using **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero external frameworks or runtime dependencies.

## Team Members

- **Mohit Pandey** *(Team Leader)*
- **Abhinav Singh**
- **Sneha Soni**
- **Nishit Verma**

## Features

- **24-Item Visual Menu Across 5 Categories**:
  - **Breakfast (5):** Masala Dosa, Idli Sambar (3 pcs), Paneer Paratha & Curd, Kanda Aloo Poha, Masala Bread Omelette
  - **Meals & Combos (6):** Veg Executive Thali, Chicken Biryani Bowl, Chole Bhature, Home-Style Rajma Chawal, Paneer Butter Masala & Naan, Egg Fried Rice & Manchurian
  - **Snacks (6):** Crispy Samosa (2 pcs), Mumbai Butter Pav Bhaji, Steamed Veg Momos (6 pcs), Grilled Cheese Sandwich, Chicken Kathi Roll, Peri-Peri Masala Fries
  - **Beverages (4):** Masala Cutting Chai, Iced Cold Coffee, Fresh Mango Lassi, Fresh Lime Soda (Sweet/Salt)
  - **Desserts (3):** Warm Gulab Jamun (2 pcs), Fudge Chocolate Brownie, Saffron Rasmalai (2 pcs)
- **Today's Canteen Spotlight & Quick-Add Picks:** Featured hero banner with one-click dish add buttons and a quick-apply student promo chip (`CAMPUS10`).
- **Search, Filter & Sort Controls:** Real-time keyword search, category tabs with live item counts, **Veg Only** and **Bestsellers** toggles, and sorting (*Recommended*, *Price: Low to High*, *Price: High to Low*, *Fastest Prep Time*).
- **Interactive Tray & Dynamic Billing:**
  - Synchronized `+ Add` and `− qty +` steppers between menu cards and the tray.
  - Automatic calculation of **Item Subtotal**, **Student Discount** (`CAMPUS10` — 10% off on ₹100+), **GST (5%)**, optional **Parcel Packaging (+₹10)** for Takeaway orders, and **Bill Total**.
- **Customer Details & Form Validation:**
  - Validates **Full Name**, **Student / Staff ID** (`4–16` alphanumeric characters), **10-digit Phone Number** (starting with `6–9`), conditional **Table / Counter** selection for Dine-In orders, optional **Special Instructions** (140-character limit), and non-empty tray checks.
- **Order Summary, Confirmation & Printable Receipt Popups:**
  - Step 1 **Confirm Your Order** review modal with *Edit Order* and *Confirm & Place Order* options.
  - Step 2 **Order Confirmed!** receipt modal generating a `#CB-XXXX` counter token, timestamp, print-ready layout (`@media print`), and local order history saved in `localStorage` under **Recent Orders**.

## Project Structure

```text
Fronten_project/
├── index.html                         # Semantic UI layout, order form & modals
├── styles.css                         # Responsive theme, card layout & print styles
├── app.js                             # Menu data, filtering, cart logic & validation
├── images/                            # 24 local dish photographs (.jpg)
├── CampusBite_Canteen_Presentation.pptx # 9-slide project presentation with screenshots
└── README.md                          # Project documentation
```

## How to Run

1. **Direct Browser Preview:** Open `index.html` directly in any modern web browser.
2. **Using a Local Static Server (Recommended):**
   ```powershell
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080/` in your browser.
