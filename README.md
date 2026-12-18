# E-Commerce Backend - Module 4
Node.js + Express + MongoDB + JWT + bcryptjs

## Run
npm install
npm run dev

## Features
- JWT Auth + bcrypt password hashing
- RBAC - admin / user / guest
- CRUD for Products, Orders, Users
- Filter, Search, Sort for Products
- RapidMiner based Recommendation: User order history category vachu product recommend pannum

## APIs
POST /api/auth/register, POST /api/auth/login
GET /api/products?search=phone&category=electronics&sort=low
POST /api/products (admin only)
GET /api/analytics/recommendations 