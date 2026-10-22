# 🌍 Stayora

A full-stack web application where users can discover, list, and review travel accommodations from around the world.

---

## 📖 Overview

**Stayora** is a full-stack web application built with **Node.js**, **Express**, and **MongoDB**. It allows users to:

- Browse travel property listings from across the globe
- Create, edit, and delete their own property listings with image uploads
- Leave reviews on listings
- Register, log in, and manage their account securely

The project follows the **MVC (Model-View-Controller)** architecture and demonstrates core backend development concepts including RESTful routing, authentication, authorization, cloud media storage, and server-side validation.

---

## ✨ Key Features

- 🔐 **User Authentication** — Secure signup/login/logout using Passport.js (Local Strategy) with session management
- 🏠 **Listing Management** — Full CRUD operations for property listings (Create, Read, Update, Delete)
- 🖼️ **Image Upload** — Upload property images directly to **Cloudinary** via Multer
- ⭐ **Reviews System** — Authenticated users can post and delete reviews on listings
- 🔒 **Authorization** — Only listing owners can edit/delete their listings; only review authors can delete their reviews
- ✅ **Server-side Validation** — Request data is validated using **Joi** before being persisted to the database
- 💬 **Flash Messages** — User-friendly success and error notifications using `connect-flash`
- 🗺️ **Cascading Deletes** — Reviews are automatically removed when a listing is deleted
- 🚫 **Custom Error Handling** — Centralized error handler with a dedicated error page

---

## 🏗️ Architecture

The project follows the **MVC (Model-View-Controller)** pattern with a clear separation of concerns:

```
Client (Browser)
      │
      ▼
  Express Router  ──►  Middleware (Auth, Validation, Ownership checks)
      │
      ▼
  Controller Layer  ──►  Model Layer (Mongoose / MongoDB)
      │
      ▼
   View Layer (EJS Templates)
      │
      ▼
  Client (Browser)
```

### Request Lifecycle

1. **Client** sends an HTTP request
2. **Express Router** matches the route and applies middleware (e.g., `isLoggedIn`, `isOwner`, `validateListing`)
3. **Controller** handles the business logic and interacts with Mongoose **Models**
4. **Model** queries/updates **MongoDB** and returns data
5. **Controller** passes data to the **EJS View**, which renders the HTML response back to the client

### Key Design Decisions

- **MVC Architecture** — Routes, controllers, and models are cleanly separated for maintainability
- **Middleware-based Guards** — Authentication and authorization logic is centralized in `middleware.js` and reused across routes
- **Cloudinary Storage** — Images are stored in the cloud, keeping the app stateless and scalable
- **Joi Validation** — All incoming data is validated server-side before touching the database

---

## 🛠️ Tech Stack

| Category             | Technology                            | Purpose                                      |
| -------------------- | ------------------------------------- | -------------------------------------------- |
| **Runtime**          | Node.js                               | JavaScript runtime environment               |
| **Framework**        | Express.js v5                         | HTTP server and routing                      |
| **Database**         | MongoDB                               | NoSQL database for storing application data  |
| **ODM**              | Mongoose                              | MongoDB object modeling for Node.js          |
| **Templating**       | EJS + EJS-Mate                        | Server-side HTML rendering with layouts      |
| **Authentication**   | Passport.js + passport-local          | User authentication strategy                 |
| **Password Hashing** | passport-local-mongoose               | Secure password storage with salting/hashing |
| **Session**          | express-session                       | Server-side session management               |
| **Flash Messages**   | connect-flash                         | Temporary one-time user notifications        |
| **Validation**       | Joi                                   | Schema-based server-side data validation     |
| **File Upload**      | Multer                                | Handling `multipart/form-data` file uploads  |
| **Cloud Storage**    | Cloudinary + multer-storage-cloudinary| Cloud-based image storage and delivery       |
| **Method Override**  | method-override                       | Enables PUT/DELETE from HTML forms           |
| **Environment Vars** | dotenv                                | Loads `.env` variables into `process.env`    |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local instance running on port `27017`)
- A [Cloudinary](https://cloudinary.com/) account (free tier works)
- [Git](https://git-scm.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/stayora.git
cd stayora
```

> Replace `your-username` with your actual GitHub username.

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the root directory of the project and add the following:

```env
CLOUD_NAME=your_cloudinary_cloud_name
COULD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

> 🔑 You can find these values in your [Cloudinary Dashboard](https://console.cloudinary.com/).  


---

### 4. (Optional) Seed the Database

If you want to pre-populate the database with sample listings:

```bash
node init/index.js
```

---

### 5. Start the Server

```bash
node app.js
```

The application will be running at **[http://localhost:8080](http://localhost:8080)**.

You should see the following output in your terminal:
```
Connected to MongoDB
Server is running on port 8080
```

---

## 📁 Project Structure

```
stayora/
│
├── controllers/                  # Business logic (MVC Controller layer)
│   ├── listings.js               # Handles listing CRUD operations
│   ├── reviews.js                # Handles review create/delete operations
│   └── users.js                  # Handles signup, login, logout
│
├── models/                       # Mongoose schemas (MVC Model layer)
│   ├── listing.js                # Listing schema (title, image, price, location, owner, reviews)
│   ├── reviews.js                # Review schema (rating, comment, author)
│   └── users.js                  # User schema via passport-local-mongoose
│
├── routes/                       # Express route definitions
│   ├── listing.js                # /listings routes (full CRUD)
│   ├── review.js                 # /listings/:id/reviews routes
│   └── users.js                  # /signup, /login, /logout routes
│
├── views/                        # EJS templates (MVC View layer)
│   ├── layouts/                  # Base layout template (ejsMate boilerplate)
│   ├── includes/                 # Reusable partials (navbar, footer, flash messages)
│   ├── listings/                 # Listing pages (index, show, new, edit, error)
│   └── users/                    # Authentication pages (signup, login)
│
├── public/                       # Static assets served to the client
│   ├── css/                      # Stylesheets
│   └── js/                       # Client-side JavaScript
│
├── utils/                        # Utility helpers
│   ├── wrapAsync.js              # Wraps async route handlers to pass errors to Express
│   └── ExpressError.js           # Custom error class with HTTP status code
│
├── init/                         # Database initialization / seed scripts
│
├── app.js                        # Main application entry point
├── middleware.js                 # Custom middleware (isLoggedIn, isOwner, isReviewer, validateListing, validateReview)
├── schema.js                     # Joi validation schemas for listings and reviews
├── cloudConfig.js                # Cloudinary & Multer storage configuration
├── package.json                  # Project metadata and npm dependencies
├── .env                          # Environment variables (not committed to Git)
└── .gitignore                    # Files and folders ignored by Git
```

---

## 🔒 Security Notes

- The session secret should use a strong, random string in production environments.
- All user passwords are salted and hashed automatically by `passport-local-mongoose`.

---

## 📄 License

This project is built for educational purposes as part of a web development.
