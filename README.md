# Ember & Gold — Smart QR-Based Restaurant Ordering & Management System

A full-stack, responsive restaurant ordering and operations platform featuring **interactive 3D WebGL animations (Three.js)**, **unique table QR code generation & scanning**, **real-time SSE kitchen order syncing**, **role-based dashboards (Customer, Kitchen, Waiter, Admin)**, **Test Mode Payment Gateway (UPI, Card/Online, Cash)**, and a **MySQL relational database**.

---

## Key Features

### Customer Experience
- **Interactive 3D Hero Showcase**: Three.js WebGL rotating Smart QR Dining Hologram with ember particles and cursor parallax, plus 3D perspective dish cards.
- **QR Table Auto-Identification**: Scan a table QR (`/table/:token`) or use the in-app **Scan Table QR** simulator to bind your dining table automatically.
- **Live Menu & Search**: Browse categories, search dishes, filter by Pure Veg or Chef Spicy, inspect prep time & ratings, and manage cart quantities.
- **Test Mode Checkout & Digital Receipts**: Pay via **UPI (dynamic QR)**, **Online/Card (SmartPay Test Gateway)**, or **Cash at Table**, with itemized GST billing and printable/PDF receipts.
- **Live Order Tracker & History**: Real-time Server-Sent Events (SSE) progress tracker (`Order Received → Preparing → Ready → Completed`) and previous order lookup.
- **Reviews & Ratings**: Submit overall, food, and service ratings with verified customer feedback.

### Kitchen Dashboard (`/kitchen`)
- Instant SSE notification feed for new pending orders.
- Accept or Reject incoming orders.
- 1-click kitchen workflow status updates (`Order Received → Preparing → Ready → Completed`).
- Displays table number, dining zone, special chef notes, and itemized dish quantities.

### Waiter Dashboard (`/waiter`)
- Live floor table grid showing occupancy (`Available`, `Occupied`, `Reserved`, `Cleaning`).
- Assist guests by placing orders directly for any table.
- Confirm cash/table payments and mark ready orders as served.

### Admin Dashboard (`/admin`)
- **Revenue & Sales Analytics**: Total revenue, collected payments, active tables, customer counts, daily revenue bar chart, and top-performing dishes.
- **Daily & Monthly Sales Reports**: Switchable daily/monthly breakdowns with one-click **CSV export**.
- **Menu & Categories CRUD**: Create, edit, toggle availability, and delete categories & food items.
- **Tables & Unique QR Generator**: Create tables, auto-generate unique QR codes (`qrcode` PNG DataURLs), download printable PNGs, and regenerate tokens.
- **Staff & Reviews Management**: Add/enable/disable/remove Kitchen and Waiter accounts and review guest feedback.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router, Three.js (3D WebGL), Lucide Icons, `qrcode.react`, Custom CSS3 3D Design System |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, `qrcode`, `express-validator`, Server-Sent Events (SSE) |
| **Database** | MySQL 8.0+ (`mysql2/promise`) — with optional zero-install `DB_CLIENT=sqlite` (`node:sqlite`) local dev/test mode |
| **API Testing** | Postman Collection (`postman/Smart_QR_Restaurant.postman_collection.json`) + Node.js Integration Test Suite |

---

## MySQL Database Schema (10 Normalized Tables)

```mermaid
erDiagram
    restaurants ||--o{ users : employs
    restaurants ||--o{ tables : contains
    restaurants ||--o{ food_categories : organizes
    restaurants ||--o{ food_items : serves
    tables ||--o{ qr_codes : generates
    tables ||--o{ orders : places
    users ||--o{ orders : handles
    food_categories ||--o{ food_items : groups
    orders ||--|{ order_items : includes
    food_items ||--o{ order_items : references
    orders ||--o{ payments : settles
    orders ||--o{ reviews : receives
```

Tables included in [`backend/database/schema.sql`](backend/database/schema.sql):
1. `restaurants`
2. `users`
3. `tables`
4. `qr_codes`
5. `food_categories`
6. `food_items`
7. `orders`
8. `order_items`
9. `payments`
10. `reviews`

---

## Project Folder Structure

```text
smart-qr-restaurant/
├── backend/
│   ├── database/
│   │   ├── schema.sql              # MySQL 8+ DDL for all 10 tables
│   │   ├── schema.sqlite.sql       # SQLite DDL mirror for zero-install dev mode
│   │   └── setup.js                # Schema initializer & realistic data seeder
│   ├── src/
│   │   ├── config/db.js            # MySQL pool + transaction wrapper
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT verify & role-based access control
│   │   │   └── errorHandler.js     # Validation & global error handler
│   │   ├── routes/
│   │   │   ├── adminRoutes.js      # Analytics, daily/monthly reports, staff CRUD
│   │   │   ├── authRoutes.js       # Register, login, profile
│   │   │   ├── menuRoutes.js       # Categories & food items CRUD + search
│   │   │   ├── orderRoutes.js      # Order placement, SSE stream, status updates
│   │   │   ├── paymentRoutes.js    # Test mode checkout & digital receipts
│   │   │   ├── reviewRoutes.js     # Reviews & rating statistics
│   │   │   └── tableRoutes.js      # Tables, QR identification, QR regeneration
│   │   ├── utils/
│   │   │   ├── eventBus.js         # SSE real-time broadcast hub
│   │   │   └── qrHelper.js         # Unique token & PNG QR generator
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/api.test.js           # Automated API integration tests
│   └── .env.example
├── frontend/
│   ├── public/images/dishes/       # Custom dark-gold dish illustrations
│   └── src/
│       ├── components/             # Hero3DScene, Navbar, QrScannerModal, CartDrawer, CheckoutModal, ReceiptModal
│       ├── context/AppContext.jsx  # Auth, active QR table, cart & toast state
│       ├── pages/                  # MenuPage, OrderTrackingPage, ReviewsPage, LoginPage, KitchenDashboard, WaiterDashboard, AdminDashboard
│       ├── services/api.js
│       └── styles/index.css        # Obsidian/Brown + Saffron/Gold 3D theme
├── postman/
│   └── Smart_QR_Restaurant.postman_collection.json
└── package.json
```

---

## Installation & Setup

### 1. Prerequisites
- **Node.js** v20+ (tested on Node v24)
- **MySQL 8.0+** (or use `DB_CLIENT=sqlite` in `backend/.env` for instant local preview without installing MySQL)

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure MySQL & Environment
Create `backend/.env` from `backend/.env.example`:
```env
PORT=5000
FRONTEND_URL=http://localhost:5173
DB_CLIENT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_qr_restaurant
JWT_SECRET=your_super_secret_jwt_key
```

> **Tip (Zero-Install Local Preview):** If MySQL is not installed yet, set `DB_CLIENT=sqlite` in `backend/.env` and the backend will automatically initialize and seed `backend/database/dev_restaurant.sqlite`.

### 4. Initialize Schema & Seed Data
```bash
npm run db:setup
```

### 5. Run Backend & Frontend
Open two terminals:
```bash
# Terminal 1 — Express API Server (http://localhost:5000)
npm run dev:backend

# Terminal 2 — React + Vite Frontend (http://localhost:5173)
npm run dev:frontend
```

---

## Demo Accounts (Seeded)

| Role | Email | Password | Dashboard |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@embergold.com` | `Admin@123` | `/admin` |
| **Kitchen** | `kitchen@embergold.com` | `Kitchen@123` | `/kitchen` |
| **Waiter** | `waiter@embergold.com` | `Waiter@123` | `/waiter` |
| **Customer** | `customer@embergold.com` | `Customer@123` | `/` |

Sample QR Table URLs:
- `http://localhost:5173/table/QR-T01-EMBER`
- `http://localhost:5173/table/QR-T02-EMBER`

---

## API Testing (Automated + Postman)

Run the automated backend integration tests:
```bash
npm run test:backend
```

Import [`postman/Smart_QR_Restaurant.postman_collection.json`](postman/Smart_QR_Restaurant.postman_collection.json) into **Postman** to test all REST endpoints with automatic JWT token chaining.
