# Admin Dashboard – React Frontend

This is the **frontend admin dashboard** built with **React.js** for managing users, categories, and products.  
It connects to a **Laravel REST API** backend and is designed for **admin-only access**.

---

## ✨ Features

- Admin authentication & protected routes
- User management (list / delete)
- Category management (create / list / delete)
- Product management with image display
- Centralized API services using Axios
- Clean layout separation (Admin / Main layout)
- Responsive UI with Tailwind CSS

---

## 🛠 Tech Stack

- React.js (Vite)
- React Router
- Axios
- Tailwind CSS

---

## 📁 Project Structure

src/
├── assets/          # Static assets
├── auth/            # Authentication logic
├── components/      # Reusable UI components
│   └── AdminLayout.jsx
├── layout/          # App layouts
│   └── MainLayout.jsx
├── pages/           # Page components (Users, Products, Categories)
├── routes/          # Route definitions
│   └── protectedRoute.jsx
├── services/        # API service files
│   ├── api.js
│   ├── categoriesApi.js
│   ├── productApi.js
│   └── users.js
├── App.jsx
├── main.jsx
└── index.css
