# Store Rating Platform

A simple full stack store rating web application made with React, Express, Node.js, MySQL, JWT, and bcrypt. The style is intentionally basic and clean like a college internship project.

## Tech Stack

- Frontend: React JS with Vite, React Router, Axios, Basic CSS
- Backend: Node.js, Express.js
- Database: MySQL
- Authentication: JWT and bcrypt

## Folder Structure

```text
Store Management/
  backend/
    config/
      db.js
      initDb.js
    controllers/
      adminController.js
      authController.js
      ownerController.js
      userController.js
    middleware/
      authMiddleware.js
    routes/
      adminRoutes.js
      authRoutes.js
      ownerRoutes.js
      userRoutes.js
    utils/
      validators.js
    schema.sql
    sample-data.sql
    server.js
    package.json
  frontend/
    src/
      components/
      context/
      pages/
      services/
      App.jsx
      main.jsx
      styles.css
      utils.js
    index.html
    package.json
  package.json
  README.md
```

## Setup

1. Install MySQL and keep the MySQL server running.
2. Create `backend/.env` from `backend/.env.example` if your MySQL username or password is different.
3. Install dependencies from the project root:

```bash
npm install
```

4. Start frontend and backend together:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` and the frontend runs on the Vite URL shown in the terminal, usually `http://localhost:5173`.

On first backend start, the app creates the database, tables, and sample data automatically. The SQL files are also included for manual database setup.

## Sample Login Details

All sample users use this password:

```text
Password@123
```

- Admin: `admin@store.com`
- Normal User: `user@store.com`
- Store Owner: `owner@store.com`

## Validations

- Name: 20 to 60 characters
- Address: maximum 400 characters
- Password: 8 to 16 characters, at least one uppercase letter, and at least one special character
- Email: valid email format
- Rating: 1 to 5

Validations are applied in both frontend and backend.

## API Routes

### Auth

- `POST /api/auth/register` - register normal user
- `POST /api/auth/login` - login for all roles
- `PUT /api/auth/change-password` - change password for logged-in user

### Admin

- `GET /api/admin/dashboard` - total users, stores, and ratings
- `POST /api/admin/users` - add admin, normal user, or store owner
- `POST /api/admin/stores` - add store
- `GET /api/admin/stores` - store list with filters and sorting
- `GET /api/admin/users` - users list with filters and sorting
- `GET /api/admin/users/:id` - user details, including owner average rating
- `GET /api/admin/owners` - store owners for store form dropdown

### Normal User

- `GET /api/user/stores` - list stores with overall rating and my rating
- `POST /api/user/ratings` - submit or update rating

### Store Owner

- `GET /api/owner/dashboard` - average rating and users who rated owner's stores

## Main Features

- Single login page for Admin, Normal User, and Store Owner
- Register, login, logout, change password
- JWT protected routes
- Admin dashboard with total counts
- Admin user and store management
- Store and user tables with search filters and sorting
- Normal user store listing with submit/update rating
- Store owner dashboard with average rating and rated users table
- Simple responsive layout with header, sidebar, cards, forms, and tables
