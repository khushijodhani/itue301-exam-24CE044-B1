# SwiftParcel – Courier Booking & Tracking System

## 1. Project Overview

SwiftParcel is a full-stack courier parcel booking, tracking, and hub-management web application built for **ITUE301 – Advanced Web Development Frameworks (Set A)**. Customers can register, log in, calculate live parcel charges, book shipments from operational hubs, filter and view their parcels, and cancel bookings. Courier agents have role-restricted access to manage parcel status transitions and operational hubs, backed by JWT authentication, MongoDB persistence, `node-cache` response caching, and asynchronous `EventEmitter` notifications.

---

## 2. Technology Stack

- **Frontend:** React (Vite), React Router DOM (`react-router-dom`), Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose (`mongoose`)
- **Authentication & Security:** `jsonwebtoken` (JWT, 1h expiry), `bcrypt`, `cors`, `dotenv`
- **Caching & Async Events:** `node-cache` (60s TTL), Node.js `EventEmitter`

---

## 3. Folder Structure

```text
swiftparcel/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   └── ParcelCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AgentPanel.jsx
│   │   │   ├── BookParcelPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── MyParcelsPage.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   ├── cache.js
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hubController.js
│   │   └── parcelController.js
│   ├── events/
│   │   └── parcelEvents.js
│   ├── listeners/
│   │   └── notificationListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validateParcel.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   ├── utils/
│   │   ├── parcelHelpers.js
│   │   └── seedData.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## 4. Prerequisites

- **Node.js** (v18+ recommended; verified on v24.13.0) and **npm**
- **MongoDB** (local Community Server running on `127.0.0.1:27017` or MongoDB Atlas URI)
- **MongoDB Compass** (optional, for inspecting saved documents)
- **Postman** or **Thunder Client** (for API testing)

---

## 5. MongoDB Setup

1. Ensure the local MongoDB service is running on port `27017`.
2. Copy `backend/.env.example` to `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_strong_jwt_secret
   PORT=5000
   ```
3. On server startup, `seedDatabase()` automatically populates 4 hubs (3 operational and 1 non-operational `Delhi North Hub`) if the `hubs` collection is empty, plus a default agent account (`agent@swiftparcel.com` / `Agent@123`) in `customers`.

---

## 6. Installation Commands

Install backend and frontend dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Configure frontend environment by copying `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

---

## 7. Backend Run Instructions

```bash
cd backend
npm start
```
*(Or `node server.js`)*  
The API server starts on `http://localhost:5000`.

---

## 8. Frontend Run Instructions

```bash
cd frontend
npm run dev
```
Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

To build for production and verify lazy-loaded chunks:

```bash
cd frontend
npm run build
```

---

## 9. API Endpoint Documentation

Base URL: `http://localhost:5000/api/v1`

| Method | Endpoint | Access | Request Body / Notes | Success Code |
| --- | --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | `{ name, email, password, phone? }` (always assigns `customer` role) | `201` |
| `POST` | `/auth/login` | Public | `{ email, password }` | `200` |
| `GET` | `/hubs` | Public | Returns all hubs; sets `X-Cache: MISS` or `HIT` | `200` |
| `PATCH` | `/hubs/:id` | Agent | `{ isOperational?, name?, city?, pincode? }`; invalidates `hubs:all` cache | `200` |
| `POST` | `/parcels` | Customer | `{ originHubId, destinationCity, weightKg, serviceType }` | `201` |
| `GET` | `/parcels/my` | Customer | Lists authenticated customer's parcels newest-first with populated hub | `200` |
| `PATCH` | `/parcels/:id/cancel` | Owner only | Cancels parcel only when `status === "booked"` | `200` |
| `PATCH` | `/parcels/:id/status` | Agent | `{ status }` — allows next immediate step (`booked → in-transit → out-for-delivery → delivered`) | `200` |

Error responses follow `{ "success": false, "message": "..." }` across `400`, `401`, `403`, `404`, `409`, and `500`.

---

## 10. Richardson Maturity Model (RMM)

**Level Achieved: Level 2**

The SwiftParcel API separates entities into distinct resource URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`) and applies appropriate HTTP verbs (`GET`, `POST`, `PATCH`) for each operation. It consistently returns semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), stopping short of Level 3 since responses do not embed HATEOAS hypermedia links.

---

## 11. Bundle-Size Comparison (Lazy Loading Evidence)

Measured using `npm run build` (`vite build`) in `frontend/`:

| Build Configuration | Main JS Bundle | AgentPanel Chunk | Notes |
| --- | --- | --- | --- |
| Baseline (before `React.lazy`, Task 1) | `dist/assets/index-D8WW0JGD.js` — `275.72 kB` (`gzip: 86.98 kB`) | None (bundled in main chunk) | Static import of `AgentPanel` |
| After `React.lazy` & `Suspense` (Task 2) | `dist/assets/index-BCaiHfRb.js` — `278.16 kB` (`gzip: 87.90 kB`) | `dist/assets/AgentPanel-DoX1haiX.js` — `1.09 kB` (`gzip: 0.58 kB`) | `AgentPanel` split into a dedicated async chunk; main bundle also includes `services/api.js` |

---

## 12. Cache Response-Time Table (`GET /api/v1/hubs`)

Measured against `http://localhost:5000/api/v1/hubs` (with `PATCH /api/v1/hubs/:id` invalidating `hubs:all` between MISS measurements; verify in Postman via the `X-Cache` response header and Postman's response timer):

| Request # | Cache MISS (`X-Cache: MISS`) | Cache HIT (`X-Cache: HIT`) |
| --- | --- | --- |
| Run 1 | `20.54 ms` | `3.59 ms` |
| Run 2 | `8.10 ms` | `3.41 ms` |
| Run 3 | `8.27 ms` | `3.79 ms` |
| **Average** | **`12.30 ms`** | **`3.60 ms`** |

Cache HIT responses served from `node-cache` in RAM were roughly **3.4× faster** on average than cache MISS responses that had to query MongoDB over TCP.

---

## 13. EventEmitter Asynchronous Processing

- `backend/events/parcelEvents.js` defines `ParcelEventEmitter extends EventEmitter` and exports a single shared instance.
- `backend/listeners/notificationListener.js` registers a `parcel-booked` listener once at server startup in `server.js`, logging `[NOTIFY] start`, simulating a 2-second SMS delay, and logging `[NOTIFY] done` (catching and logging any errors).
- In `parcelController.js`, `createParcel` emits `parcel-booked` after saving the parcel and immediately sends `201 Created`, so `requestLogger` records `POST /api/v1/parcels 201` before `[NOTIFY] done` appears ~2 seconds later.

---

## 14. Scaling Analysis

If three backend instances run behind a load balancer, in-memory `node-cache` breaks cache coherence because each instance maintains separate RAM—invalidating `hubs:all` via `PATCH /api/v1/hubs/:id` on Instance A leaves stale data in Instances B and C until TTL expiry. Similarly, an in-process `EventEmitter` executes listeners only inside the instance that handled the request and drops pending 2-second notification jobs if that instance crashes or restarts. Replacing `node-cache` with a shared **Redis** cache and replacing `EventEmitter` with a distributed message broker (**RabbitMQ**, **Kafka**, or **Redis Pub/Sub / BullMQ**) removes mutable per-process state. This preserves **stateless service design**, allowing any instance behind the load balancer to handle any request identically and scale horizontally.

---

## 15. Testing Instructions

1. Start MongoDB (`127.0.0.1:27017`), start the backend (`cd backend && npm start`), and start the frontend (`cd frontend && npm run dev`).
2. Test endpoints in Postman or Thunder Client:
   - `POST /api/v1/auth/register` (verify `role` stays `customer`; re-send same email to verify `409`).
   - `POST /api/v1/auth/login` (copy JWT `token`; also test `agent@swiftparcel.com` / `Agent@123`).
   - `GET /api/v1/hubs` (first call returns `X-Cache: MISS`; second call returns `X-Cache: HIT`; `PATCH /api/v1/hubs/:id` as agent invalidates cache so next `GET` returns `X-Cache: MISS`).
   - `POST /api/v1/parcels` (verify `201` returns immediately while `[NOTIFY] done` logs 2 seconds after `requestLogger`; test invalid weight/hub ID for `400`).
   - `GET /api/v1/parcels/my`, `PATCH /api/v1/parcels/:id/cancel`, and `PATCH /api/v1/parcels/:id/status` (verify role guards `401`/`403` and transition rules `400`).
3. In the browser (`http://localhost:5173`), log in as a customer to test `/book` live estimate + booking and `/my-parcels` status filtering + cancellation, and log in as the agent (`agent@swiftparcel.com` / `Agent@123`) with Chrome DevTools Network throttling set to **Slow 3G** to verify the `AgentPanel` chunk loads only when navigating to `/agent`.
