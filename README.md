# SwiftParcel – Courier Booking & Tracking System

A full-stack courier parcel booking and tracking platform built with React (Vite), Express.js, MongoDB (Mongoose), JWT authentication, `node-cache`, and Node.js `EventEmitter`.

---

## 1. Bundle-Size Comparison (Lazy Loading Evidence)

Measured using `npm run build` (`vite build`) in `frontend/`:

| Build Configuration | Main JS Bundle | AgentPanel Chunk | Notes |
| --- | --- | --- | --- |
| Baseline (before `React.lazy`, Task 1) | `dist/assets/index-D8WW0JGD.js` — `275.72 kB` (`gzip: 86.98 kB`) | None (bundled in main chunk) | Static import of `AgentPanel` |
| After `React.lazy` & `Suspense` (Task 2) | `dist/assets/index-BCaiHfRb.js` — `278.16 kB` (`gzip: 87.90 kB`) | `dist/assets/AgentPanel-DoX1haiX.js` — `1.09 kB` (`gzip: 0.58 kB`) | `AgentPanel` split into a dedicated async chunk; main bundle also includes `services/api.js` |

*(Additional sections—setup, API docs, Richardson Maturity Model, cache timings, EventEmitter, and scaling analysis—will be completed as Tasks 3–5 are implemented.)*
