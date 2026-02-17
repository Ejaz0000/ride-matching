# Ride Matching API

A REST API for matching riders with nearby drivers using Node.js, Express, and PostgreSQL.

## Live API

**Deployed at:** https://ride-matching-api.onrender.com/

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd ride-matching
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file and update values:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials and JWT secret.

### 4. Set up the database

Create a PostgreSQL database and run the following schema:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE drivers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    current_lat DECIMAL(10, 8),
    current_lng DECIMAL(11, 8),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cars (
    id SERIAL PRIMARY KEY,
    driver_id INTEGER REFERENCES drivers(id),
    model VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Run the server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
node server.js
```

The server will start on `http://localhost:5000` (or the PORT specified in `.env`).

---

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

---

## Authentication

### Register User

**POST** `/auth/register`

Creates a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "1234567890",
  "password": "secret123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "phone": "1234567890"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Phone already registered",
  "errors": null
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    { "field": "name", "message": "Name must be at least 3 characters" },
    { "field": "phone", "message": "Phone must be valid (10-15 digits)" }
  ]
}
```

---

### Login

**POST** `/auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "phone": "1234567890",
  "password": "secret123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "phone": "1234567890"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found",
  "errors": null
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": null
}
```

---

## Rides

### Request Ride (Find Nearby Drivers)

**POST** `/ride/request`

Finds available drivers within a specified radius from the pickup location.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "user_id": 1,
  "pickup_lat": 23.8103,
  "pickup_lng": 90.4125,
  "radius_km": 5
}
```

**Success Response (200):**
```json
{
  "success": true,
  "available_drivers": [
    {
      "driver_id": 1,
      "car_model": "Toyota Camry",
      "distance_km": 1.25,
      "location": {
        "lat": 23.8150,
        "lng": 90.4100
      }
    },
    {
      "driver_id": 2,
      "car_model": "Honda Civic",
      "distance_km": 3.45,
      "location": {
        "lat": 23.8200,
        "lng": 90.4200
      }
    }
  ]
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "No token provided",
  "errors": null
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Unauthorized user",
  "errors": null
}
```

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": null
}
```



