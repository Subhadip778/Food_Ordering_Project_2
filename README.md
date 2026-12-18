# Food Ordering Website (MERN + AI)

A full-stack food ordering web application built with React, Redux Toolkit, Node.js, Express, and MongoDB, featuring Stripe checkout, Cloudinary avatar uploads, email-based password reset, admin restaurant/menu management, and Groq-powered AI dish descriptions and review insights.

**Live Demo:** [https://foodorderingproject2.vercel.app](https://foodorderingproject2.vercel.app)

---

## Features

- **Browse & Discover Restaurants:** Search restaurants by keyword, filter by Pure Veg, and sort by ratings or review count.
- **Restaurant Menus & Cart:** View categorized menus, check stock availability, and add/update/remove items in a persistent cart tied to the selected restaurant.
- **Checkout & Orders:** Pay securely via Stripe Checkout, automatically create orders with stock validation, and view order history and detailed order receipts.
- **User Authentication & Profile:** Sign up, log in, update profile/avatar (Cloudinary), update password, and reset forgotten passwords via email (Nodemailer + Pug templates).
- **Admin Controls:** Create/delete restaurants, create/delete menu categories, and add/delete food items directly from the UI when signed in with an `admin` role.
- **AI Integration (Groq):** Generate dish descriptions/tags/allergens (`llama-3.1-8b-instant`) and analyze restaurant review sentiment, summary bullets, and top mentions.

---

## Tech Stack

- **Frontend:** React 19, Vite, Redux Toolkit, React Router, Axios, React Toastify, FontAwesome, React Data Table Component
- **Backend:** Node.js, Express, MongoDB & Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-fileupload`, Pug
- **Integrations:** Stripe Checkout, Cloudinary, Nodemailer, Groq API
- **Deployment:** Vercel (Vite static frontend + Node.js serverless API via `api/index.js`)

---

## Project Structure

```text
Food-Ordering_Project_Internship/
├── api/
│   └── index.js          # Vercel serverless entry point wrapping Express app
├── backend/
│   ├── config/           # Database & Cloudinary configuration
│   ├── controllers/      # Route handlers (auth, restaurant, menu, foodItem, cart, order, payment, coupon, AI)
│   ├── middlewares/      # Role authorization, async wrapper, error handler
│   ├── models/           # Mongoose schemas (User, Restaurant, Menu, FoodItem, Cart, Order, Coupon)
│   ├── routes/           # Express API routes
│   ├── services/         # Groq AI services
│   ├── utils/            # APIFeatures, email, ErrorHandler, token helper, seeder
│   ├── view/             # Pug email templates
│   ├── app.js            # Express app setup
│   └── server.js         # Local HTTP server entry point
├── frontend/
│   ├── public/           # Static images and icons
│   └── src/
│       ├── Components/   # Home, Menu, Fooditem, Restaurant, Cart, Order, User, Layout
│       ├── redux/        # Store, slices, and async actions
│       └── utils/        # Axios API client
├── package.json
└── vercel.json
```

---

## Local Setup

### Prerequisites
- Node.js (v20+ or v22 LTS)
- MongoDB Atlas cluster or local MongoDB instance

### 1. Clone the repository
```bash
git clone https://github.com/Subhadip778/Food_Ordering_Project_2.git
cd Food_Ordering_Project_2
```

### 2. Install dependencies
```bash
npm install
npm --prefix backend install
npm --prefix frontend install --legacy-peer-deps
```

### 3. Configure environment variables
Create `backend/config/config.env`:

```env
PORT=8000
NODE_ENV=DEVELOPMENT

DB_LOCAL_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=90d
JWT_EXPIRES_TIME=90

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USERNAME=your_smtp_username
EMAIL_PASSWORD=your_smtp_password
EMAIL_HOST=sandbox.smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_FROM=your_sender_email

FRONTEND_URL=http://localhost:5173

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_API_KEY=your_stripe_publishable_key

GROQ_API_KEY=your_groq_api_key
```

### 4. Run locally (two terminals)

**Backend (`http://localhost:8000`):**
```bash
cd backend
npm run dev
```

**Frontend (`http://localhost:5173`):**
```bash
cd frontend
npm run dev
```

---

## API Overview

| Resource | Base Path |
| :--- | :--- |
| Users & Auth | `/api/v1/users` |
| Restaurants & Menus | `/api/v1/eats/stores` |
| Menus | `/api/v1/eats/menus` |
| Food Items | `/api/v1/eats` |
| Cart | `/api/v1/eats/cart` |
| Orders | `/api/v1/eats/orders` |
| Payments | `/api/v1` |
| Coupons | `/api/v1/coupon` |
| AI Tools | `/api/v1/ai` |

---

## Deployment (Vercel)

The root [vercel.json](vercel.json) deploys both the Vite frontend (`frontend/dist`) and the Express backend (`api/index.js`) as a single Vercel project:
- **Framework Preset:** `Other`
- **Root Directory:** `./`
- Set the backend environment variables in **Vercel -> Settings -> Environment Variables** with `NODE_ENV=PRODUCTION` and `FRONTEND_URL=https://foodorderingproject2.vercel.app`.
