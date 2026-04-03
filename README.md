# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system for a finance dashboard that manages financial records, users, roles, and provides aggregated insights for analytics.

The goal of this project is to demonstrate backend design, API structuring, data modeling, access control, and business logic implementation.

---

## Features

### User and Role Management
- User registration and login
- Role-based access control (Viewer, Analyst, Admin)
- User status management (active/inactive)
- Admin-level user management APIs

### Financial Records Management
- Create, read, update, and delete financial records
- Record fields include amount, type, category, date, and notes
- Filtering by type, category, and date
- Pagination support
- Soft delete functionality

### Dashboard APIs
- Total income and total expenses
- Net balance calculation
- Category-wise expense breakdown
- Monthly trends for financial data
- Recent activity tracking

### Access Control
- Middleware-based role authorization
- Viewers can only view data
- Analysts can view records and analytics
- Admins can manage users and records

### Validation and Error Handling
- Input validation using express-validator
- Proper HTTP status codes
- Meaningful error messages

---

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Express Validator

---

## Project Structure
  
controllers/

models/

routes/

middleware/

utils/

config/

---

## Setup Instructions

### 1. Clone Repository

git clone https://github.com/numapatait6-ai/finance-dashboard-backend.git

cd finance-dashboard-backend


### 2. Install Dependencies

npm install


### 3. Environment Variables

Create a `.env` file:

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key


### 4. Run Server

npm run dev


---

## API Endpoints

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### Users (Admin Only)
- GET `/api/users`
- GET `/api/users/:id`
- PUT `/api/users/:id`
- DELETE `/api/users/:id`

### Financial Records
- GET `/api/records`
- GET `/api/records/:id`
- POST `/api/records`
- PUT `/api/records/:id`
- DELETE `/api/records/:id`

### Dashboard
- GET `/api/dashboard/summary`

---

## Assumptions

- Default role assigned is "viewer"
- Role updates are handled by admin
- Soft delete is used instead of permanent deletion
- JWT is used for authentication

---

## Trade-offs

- Focused on clarity and maintainability rather than heavy optimizations
- No frontend included (backend-focused assignment)
- Token-based authentication without refresh tokens

---

## Author

Numa Patait

Built as Backend Assignment for Zorvyn.
