# Maquis Management Web Application

This implementation plan outlines the creation of a modern, professional web application to manage a "maquis" (Ivorian restaurant & bar), based on the requirements in `CDC gestion maquis.md`. 

The focus will be on delivering a high-quality, responsive front-end prototype with premium design aesthetics (glassmorphism, modern typography, dynamic micro-animations) using React and Vanilla CSS (no Tailwind per guidelines).

## Proposed Changes

### 1. Project Initialization
- Create a new React application using Vite (`npx -y create-vite@latest maquis-app --template react`).
- Set up necessary dependencies (e.g., `react-router-dom` for navigation, `lucide-react` for modern icons).

---

### 2. Design System & Styling (Vanilla CSS)
- **Typography:** Integrate a modern Google Font like `Inter` or `Outfit`.
- **CSS Variables:** Define a comprehensive set of CSS variables in `index.css` for a consistent theme (primary colors, background colors for light/dark mode, text colors).
- **Glassmorphism & Shadows:** Create reusable utility classes for premium glass effects (translucent backgrounds with blur) and soft shadows.
- **Animations:** Add keyframes and transition rules for hover effects, page transitions, and interactive elements.

#### `src/index.css`
Contains all global styles, CSS variables, and design tokens.

---

### 3. Core Components & Layout
- **Sidebar Navigation:** A responsive side menu to access different modules (Dashboard, Ventes, Commandes, Stocks, Rapports).
- **Top Header:** User profile, notifications, and quick actions.
- **Layout Container:** Wrapper to manage the overall structure and routing.

#### `src/components/Layout.jsx`
#### `src/components/Sidebar.jsx`
#### `src/components/Header.jsx`

---

### 4. Application Modules (Views)

#### `src/pages/Dashboard.jsx`
Overview of daily activities, revenue summaries, and quick stock alerts.

#### `src/pages/POS.jsx` (Point of Sale / Ventes)
The intuitive server interface for recording sales. It will include a grid of menu items (plats, boissons) and a current order summary panel (ticket).

#### `src/pages/Orders.jsx` (Commandes)
A view to manage and track the status of customer orders (en attente, en préparation, servi).

#### `src/pages/Inventory.jsx` (Stocks)
A data table view for managing inventory levels, alerts, and supplier orders.

---

### 5. Global State Management & Interactivity (NEW)
Currently, the application is a visual prototype. The next step is to connect the pages together using React Context so they share real-time data.
- **`src/context/AppContext.jsx`**: Create a global state provider to manage:
  - `inventory`: Current stock levels.
  - `orders`: List of active and completed orders.
  - `sales`: Total revenue and daily stats.
- **Update `POS.jsx`**: Clicking "Valider la commande" will now dispatch an action to create a new order and deduct from `inventory`.
- **Update `Orders.jsx`**: Read from the global `orders` state instead of static data. Allow changing order status (En attente -> Prêt).
- **Update `Dashboard.jsx`**: Calculate real stats based on the global state.
- **Update `Inventory.jsx`**: Read from the global `inventory` state.

---

### 6. Backend Initialization & Database (Local Server)
To make data permanent, we will build a real backend server.
- **Stack**: Node.js, Express, and SQLite (a lightweight, self-contained database that doesn't require complex installation).
- Create a new directory `backend/` alongside `maquis-app/`.
- Define the database schema for `Users`, `MenuItems`, `Inventory`, and `Orders`.
- Create REST API endpoints (GET, POST, PUT, DELETE) to manage this data.

### 7. Frontend & Backend Integration
- Replace the in-memory `AppContext` state with `fetch()` or `axios` calls to the new Express API.
- Now, when an order is created in POS, it saves to the SQLite database. If the server restarts, no data is lost.

### 8. Authentication & Security (Login)
- Implement a login screen for the application.
- Define roles: **Admin** (Gérant) can see everything. **Waiter** (Serveur) can only access POS and Orders.
- Protect the Dashboard and Inventory routes so only the Admin can access them.

### 9. Final Polish: Reports & Responsiveness
- **Reports Module (`src/pages/Reports.jsx`)**: Build the missing view to show daily/weekly revenue charts and export options.
- **Responsive Design**: Adjust the CSS (Sidebar, Grids, POS layout) to ensure it works flawlessly on tablets (iPad) and mobile phones, which is crucial for waiters moving around the Maquis.

> [!IMPORTANT]
> **Open Question for User:**
> Ce plan complet nous mènera jusqu'à une application 100% prête pour la production. L'utilisation de **Node.js avec SQLite** pour la base de données est la solution la plus simple à installer sur votre machine actuelle. Est-ce que ce choix technique et ces étapes vous conviennent pour continuer ?
