# SnapCart: E-Commerce-Application
A full-stack e-commerce application built using Spring Boot, MySQL, JWT authentication, and a Vanilla JavaScript frontend. This project includes an admin dashboard, product management system, order handling, revenue analytics, authentication, pagination, Swagger API documentation, and hybrid image handling.

Live Demo
Deployed Application: 
GitHub Repository: https://github.com/Nehapreethigit/SnapCart---E-Commerce-Application/tree/main

Project Overview
This project was built to learn Spring Boot properly through a real-world full-stack application instead of basic CRUD tutorials.

The application includes:

Admin login with JWT authentication
Product management
Category management
Order management
Revenue dashboard analytics
User-side product browsing and ordering
Swagger API documentation
Hybrid image management system

Tech Stack
Backend
Java 17
Spring Boot
Spring Data JPA
Spring Security
JWT Authentication
Maven
Swagger / OpenAPI
Frontend
HTML5
CSS3
JavaScript
Fetch API
Database
MySQL (Railway)
Deployment
Render (Backend + Frontend Hosting)
Railway (Database Hosting)
Features
Authentication & Security
JWT-based authentication
Role-based authorization
Admin and User roles
Password encryption using BCrypt
Protected routes and APIs
Product Management
Create products
Delete products
View all products
Product image support
Category assignment
Pagination and sorting support
Order Management
Place orders
View orders
Calculate total order price
Track ordered products
Revenue analytics dashboard
Frontend Features
Admin login page
Product listing page
Product creation page
Order viewing page
Dashboard analytics page
JWT token storage using localStorage
Route protection for admin pages
API Features
RESTful API architecture
DTO pattern implementation
Validation using annotations
Global exception handling
Swagger API documentation
Pagination and sorting
Project Architecture
Client
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Database
Backend Folder Structure
src/main/java
│
├── controller
├── service
├── repository
├── entity
├── dto
├── security
├── config
├── exception
└── util
Frontend Folder Structure
frontend
│
├── index.html
├── login.html
├── products.html
├── create-product.html
├── orders.html
├── dashboard.html
├── style.css
└── app.js
Database Design
Tables
users
categories
product
orders
order_items
Relationships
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
Important JPA Annotations Used
@Entity
@Id
@GeneratedValue
@OneToMany
@ManyToOne
@JoinColumn
@JosnIgnore
API Endpoints
Authentication
POST /auth/login
Products
GET /api/products
GET /api/products/{id}
POST /api/products
PUT /api/products/{id}
DELETE /api/products/{id}
Categories
GET /api/categories
POST /api/categories
DELETE /api/categories/{id}
Orders
GET /api/orders
POST /api/orders
Pagination Example
GET /api/products?page=0&size=5&sortBy=price
JWT Authentication Flow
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
Example:

Authorization: Bearer your_jwt_token
Hybrid Image Management System
Initially, the project used only file uploads with MultipartFile.

This created a major issue after deployment on Render because the uploads folder gets deleted whenever the server restarts or goes idle.

To solve this problem, a hybrid image management system was implemented.

Current Supported Methods
Upload image file
Provide external image URL
Recommended approach:

Use image URLs instead of file uploads in production
Example:

https://images.unsplash.com/example-image
Smart Image Rendering Logic
The frontend checks:

If imageUrl starts with http → render directly
If imageUrl is a file name → fetch from backend image endpoint
Major Production Issues Solved
1. Render Ephemeral Storage Issue
Problem:

Uploaded images disappeared after Render server restart
Solution:

Added support for external image URLs
Stored image URLs directly in database
2. MultipartFile API Crash
Problem:

Backend expected MultipartFile only
API returned 500 Internal Server Error when image URL was sent
Solution:

Made MultipartFile optional
Added logic for both uploaded files and image URLs
3. Database URL Length Issue
Problem:

image_url column used VARCHAR(255)
Long image URLs caused data truncation errors
Solution:

ALTER TABLE product MODIFY image_url TEXT;
Validation & Exception Handling
Validation Annotations Used
@NotBlank
@NotNull
@Min
@Valid
Example:

@Min(1)
private double price;
Exception Handling
Implemented using:

@ControllerAdvice
@ExceptionHandler
ResourceNotFoundException
GlobalExceptionHandler
Example Error Response:

{
  "message": "Category not found",
  "status": 404,
  "timestamp": "2026-03-31"
}
