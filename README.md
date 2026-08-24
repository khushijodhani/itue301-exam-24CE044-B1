# QuickBite Food Ordering System

## Project Overview
QuickBite is a simple food ordering web application where customers can browse various restaurants and securely place their food orders.

## Tech Stack
* React
* React Router
* Axios
* Express.js
* Node.js
* MongoDB
* Mongoose

## Project Structure
```text
frontend/
backend/
README.md
.env.example
.gitignore
```

## Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Backend Setup
```bash
cd backend
npm install
npm start
```
*(The backend relies on `node server.js` as defined in the `start` script)*

## MongoDB Setup
1. MongoDB is required (can be run locally or via Atlas).
2. Copy `.env.example` to `.env`.
3. Put your own MongoDB connection string into `MONGO_URI`.
4. Configure the `PORT` (default is 5000).
5. Never commit the `.env` file to version control.

## API Endpoints

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| POST | `/api/v1/auth/login` | Authenticate customer |
| GET | `/api/v1/restaurants` | Get restaurants |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders` | Get logged-in customer's orders |
| PATCH | `/api/v1/orders/:id/status` | Update order status |

## Authentication
The application uses a simplified authentication flow. Customers log in via the `POST /api/v1/auth/login` endpoint, which issues a Bearer token. This token and customer data are stored globally in the React `AuthContext`. Protected routes, such as `/order`, use a `ProtectedRoute` component to intercept and redirect unauthenticated users back to the homepage. The backend utilizes an `authGuard` middleware to validate incoming tokens for protected endpoints.

## Validation
The application relies strictly on Mongoose schema-level validation (e.g., `required`, `enum`, `min`). If validation fails, Mongoose throws a native `ValidationError`, which is intercepted by a global error-handling middleware. This middleware safely converts the failure into a structured `400 Bad Request` JSON response without exposing raw server stacks.

## Running the Project
**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
