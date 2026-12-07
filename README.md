# SnapCart: E-commerce Application

A full-stack e-commerce application built with **Spring Boot**, **MySQL**, **JWT authentication** and a **Vanilla JavaScript** frontend. It includes an admin dashboard, product management, order handling, revenue analytics, role-based security, Swagger API documentation, hybrid image handling and a **dark / light theme switch**.

## Live Demo

* Deployed Application: [https://ecommerce-fullstack-dz04.onrender.com](https://ecommerce-fullstack-dz04.onrender.com)
* GitHub Repository: [https://github.com/Nehapreethigit/SnapCart---E-Commerce-Application/tree/main]
---

# Project Overview

SnapCart was built to learn Spring Boot properly through a real-world full-stack application instead of basic CRUD tutorials.

The application includes:

* Admin login with JWT authentication
* Product management
* Category management
* Order management
* Revenue dashboard analytics
* Customer-side product browsing and ordering
* Swagger API documentation
* Hybrid image management system
* Dark / Light theme switch

---

# Tech Stack

## Backend

* Java 17
* Spring Boot
* Spring Data JPA
* Spring Security
* JWT Authentication
* Maven
* Swagger / OpenAPI

## Frontend

* HTML5
* CSS3 (CSS variables, theme overrides)
* JavaScript (ES6)
* Fetch API

## Database

* MySQL (Railway)

## Deployment

* Render (Backend + Frontend hosting)
* Railway (Database hosting)

---

# Features

## Authentication & Security

* JWT-based authentication
* Role-based authorization (Admin and User roles)
* Password encryption using BCrypt
* Protected routes and APIs
* Admin pages redirect to login when no token is present

## Product Management

* Create, update and delete products
* View all products
* Search products and filter by category
* Product image support (upload or external URL)
* Category assignment
* Pagination and sorting support

## Order Management

* Place orders from the store
* View all orders in the admin panel
* Automatic total price calculation
* Track ordered products
* Revenue analytics dashboard

## Frontend Features

* Customer store page (SnapCart home)
* Admin login page
* Admin dashboard with live stats (inventory, orders, revenue)
* Manage products page and add/edit product page
* Manage orders page
* **Dark / Light theme switch** on every page (floating button at the bottom-right)
  * Choice is saved in the browser (`localStorage`)
  * First visit follows the system theme
* JWT token storage using `localStorage`
* Route protection for admin pages

## API Features

* RESTful API architecture
* DTO pattern implementation
* Validation using annotations
* Global exception handling
* Swagger API documentation
* Pagination and sorting

---

# Project Architecture

```text
Client
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Database
```

## Backend Folder Structure

```text
src/main/java/com/piyush/ecommerce
│
├── controller
├── service
├── repository
├── entity
├── dto
├── security
├── config
└── exception
```

## Frontend Folder Structure

```text
src/main/resources/static
│
├── index.html            (customer store)
├── login.html            (admin login)
├── admin-dashboard.html  (dashboard analytics)
├── products.html         (manage products)
├── add-product.html      (add / edit product)
├── orders.html           (manage orders)
├── style.css             (styles + dark theme)
├── theme.js              (dark / light switch)
└── app.js                (API calls and page logic)
```

---

# Database Design

## Tables

* users
* categories
* product
* orders
* order_items

## Relationships

```text
User
  │
  └── OneToMany → Orders

Order
  │
  └── OneToMany → OrderItems

OrderItem
  │
  └── ManyToOne → Product

Product
  │
  └── ManyToOne → Category
```

## Important JPA Annotations Used

```java
@Entity
@Id
@GeneratedValue
@OneToMany
@ManyToOne
@JoinColumn
@JsonIgnore
```

---

# API Endpoints

## Authentication

```http
POST /auth/login
POST /auth/register-admin-secret
```

## Products

```http
GET    /api/products
GET    /api/products/category/{id}
GET    /api/products/search
GET    /api/products/count
POST   /api/products
POST   /api/products/upload
PUT    /api/products/{id}
DELETE /api/products/{id}
```

## Categories

```http
GET  /api/categories
POST /api/categories
```

## Orders

```http
GET  /api/orders
GET  /api/orders/count
POST /api/orders/place/{productId}
```

## Users

```http
GET  /api/users
POST /api/users
GET  /api/users/email
```

## Pagination Example

```http
GET /api/products?page=0&size=5&sortBy=price
```

---

# JWT Authentication Flow

```text
POST /auth/login
        ↓
Verify email and password
        ↓
Generate JWT token
        ↓
Return token to client
        ↓
Client stores token in localStorage
        ↓
Token sent in Authorization header
```

Example:

```http
Authorization: Bearer your_jwt_token
```

---

# Dark / Light Theme

SnapCart supports a dark and a light theme.

* Click the round button at the bottom-right of any page to switch.
* The selected theme is saved in `localStorage` under `snapcart-theme`.
* On the first visit, the theme follows the system setting (`prefers-color-scheme`).
* Implemented with `theme.js` (applies the theme before the page paints, so there is no flash) and a `[data-theme="dark"]` section in `style.css`.

---

# Hybrid Image Management System

Initially, the project used only file uploads with `MultipartFile`.

This created a major issue after deployment on Render, because the uploads folder is deleted whenever the server restarts or goes idle.

To solve this problem, a hybrid image management system was implemented.

## Current Supported Methods

* Upload an image file
* Provide an external image URL

Recommended approach:

> Use image URLs instead of file uploads in production.

Example:

```text
https://images.unsplash.com/example-image
```

## Smart Image Rendering Logic

The frontend checks:

* If `imageUrl` starts with `http` → render directly
* If `imageUrl` is a file name → fetch from the backend image endpoint

---

# Major Production Issues Solved

## 1. Render Ephemeral Storage Issue

**Problem:** Uploaded images disappeared after a Render server restart.

**Solution:**

* Added support for external image URLs
* Stored image URLs directly in the database

## 2. MultipartFile API Crash

**Problem:**

* Backend expected `MultipartFile` only
* API returned `500 Internal Server Error` when an image URL was sent

**Solution:**

* Made `MultipartFile` optional
* Added logic for both uploaded files and image URLs

## 3. Database URL Length Issue

**Problem:**

* `image_url` column used `VARCHAR(255)`
* Long image URLs caused data truncation errors

**Solution:**

```sql
ALTER TABLE product MODIFY image_url TEXT;
```

---

# Validation & Exception Handling

## Validation Annotations Used

```java
@NotBlank
@NotNull
@Min
@Valid
```

Example:

```java
@Min(1)
private double price;
```

## Exception Handling

Implemented using:

* `@ControllerAdvice`
* `@ExceptionHandler`
* `ResourceNotFoundException`
* `GlobalExceptionHandler`

Example error response:

```json
{
  "message": "Category not found",
  "status": 404,
  "timestamp": "2026-03-31"
}
```

---

# Swagger Documentation

Swagger UI is available at:

```text
http://localhost:8080/swagger-ui/index.html
```

For the deployed environment:

```text
https://ecommerce-fullstack-dz04.onrender.com/swagger-ui/index.html
```

---

# Admin Access

The admin account is created by calling the setup endpoint once:

```http
POST /auth/register-admin-secret
```

Default admin credentials:

```text
Name:     Neha
Email:    neha@test.com
Password: admin123
```

> Change the password and remove or protect the `/auth/register-admin-secret` endpoint before using this project in real production.

Admin login page: `/login.html`

---

# Local Setup

## Prerequisites

* Java 17
* Maven
* MySQL

## Clone Repository

```bash
git clone https://github.com/prajapatpiyush/ecommerce-fullstack.git
cd ecommerce-fullstack
```

## Configure Database

Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=your_database_url
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Run Backend

```bash
mvn spring-boot:run
```

## Create the Admin User

```bash
curl -X POST http://localhost:8080/auth/register-admin-secret
```

## Open Application

```text
http://localhost:8080
```

---

# What This Project Demonstrates

* Spring Boot backend development
* Secure API development using JWT
* Database relationship modeling
* REST API design
* DTO architecture
* Exception handling
* Pagination and sorting
* Frontend-backend integration
* Responsive UI with dark / light theming
* Production deployment debugging
* Image handling strategies for cloud deployment

---

# Future Improvements

* Docker support
* Unit testing
* Logging with SLF4J
* Redis caching
* Payment gateway integration
* Email notifications
* Wishlist and cart persistence
* Advanced product search and filtering
* Postman collection
* Database schema diagram

---

# Author

**Piyush Prajapati**

* GitHub: [https://github.com/prajapatpiyush](https://github.com/prajapatpiyush)
* Project Repository: [https://github.com/prajapatpiyush/ecommerce-fullstack](https://github.com/prajapatpiyush/ecommerce-fullstack)
* Project URL: [https://ecommerce-fullstack-dz04.onrender.com](https://ecommerce-fullstack-dz04.onrender.com)
