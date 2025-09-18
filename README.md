# Simple Inventory Management System (Assignment 12)

This is a simple backend built with Express.js and MongoDB (Mongoose).

## Features
- Express server on port 3000
- Middleware: request logger & 404 handler
- Routes:
  - GET / → "Inventory API is Running"
  - GET /health → server status
  - POST /items → add item (name, quantity, price)
  - GET /items → list all items
- MongoDB integration using Mongoose
- Postman collection included (`Inventory.postman_collection.json`)

## Setup
```bash
npm install
cp .env.example .env  # update MongoDB URI
npm run dev
```
Then test endpoints with Postman.

## Environment (.env)
```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/inventorydb
```
