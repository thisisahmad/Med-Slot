<div align="center">

<img src="frontend/src/assets/logo.PNG" alt="MedSlot" width="420" />

**Book trusted doctors. Manage care in one place.**

MedSlot is a full-stack healthcare appointment platform with a premium dark-themed patient web app, an admin/doctor panel, and a REST API. Patients browse specialists, book time slots, pay online, and use AI-assisted tools; admins and doctors manage availability, appointments, and analytics.

[![Repository](https://img.shields.io/badge/GitHub-thisisahmad%2Fmedslot-181717?logo=github)](https://github.com/thisisahmad/medslot)

### Built with

[![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)](https://gsap.com/)

[![Node.js](https://img.shields.io/badge/Node.js_18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose_8-880000?logo=mongoose&logoColor=white)](https://mongoosejs.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)](https://zod.dev/)

[![OpenAI](https://img.shields.io/badge/OpenAI-412991?logo=openai&logoColor=white)](https://openai.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?logo=razorpay&logoColor=white)](https://razorpay.com/)
[![Resend](https://img.shields.io/badge/Resend-000000?logo=resend&logoColor=white)](https://resend.com/)
[![Recharts](https://img.shields.io/badge/Recharts-22B5BF)](https://recharts.org/)

</div>

---

## Table of contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [API overview](#api-overview)
- [Deployment](#deployment)
- [Author](#author)

---

## Features

### Patient app (`frontend/`)

- Browse doctors by specialty with ratings and reviews
- Real-time slot booking (7-day window, 30-minute intervals)
- Razorpay online payments
- Profile management with Cloudinary image upload
- **AI Symptom Checker** — OpenAI-powered specialty recommendation (public)
- **AI Booking Assistant** — chat widget with tool-calling to search doctors, check slots, book/cancel (logged-in)
- Reviews on completed appointments
- Premium dark glassmorphism UI — smooth scrolling (Lenis), 3D hero scene (React Three Fiber), GSAP scroll-driven animations, Framer Motion micro-interactions

### Admin & doctor panel (`admin/`)

- Admin: add doctors, manage availability, view all appointments, analytics charts (Recharts)
- Doctor: dashboard, appointment list, complete/cancel, profile updates
- Role-based routing from a shared login screen
- Same dark MedSlot theme as the patient app — glass cards, teal accents, dark charts

### Backend (`backend/`)

- Express 5 REST API with JWT auth (patient, admin, doctor)
- MongoDB + Mongoose, Zod validation, rate limiting, Helmet
- Resend email notifications (booked / cancelled / completed)
- OpenAI integration for triage and booking assistant

---

## Architecture

```
┌─────────────────┐     ┌─────────────────┐
│  frontend :5173 │     │   admin :5174   │
│  (patients)     │     │ (admin/doctor)  │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │  HTTP /api/*
              ┌──────▼──────┐
              │ backend :4000│
              └──────┬──────┘
                     │
     ┌───────────────┼───────────────┐
     ▼               ▼               ▼
 MongoDB        Cloudinary       Razorpay
 (appointy)      (images)        (payments)
                     │
              OpenAI / Resend
```

All three apps read configuration from a **single root `.env`** file.

---

## Tech stack

| Layer | Technologies |
|-------|----------------|
| **Frontend** | React 19, Vite 6, React Router 7, Tailwind CSS 3, Framer Motion, Three.js (React Three Fiber), GSAP, Lenis |
| **Admin** | React 19, Vite 6, Tailwind CSS 3, Framer Motion, Recharts |
| **Backend** | Node.js (ESM), Express 5, Mongoose 8, JWT, bcrypt, Zod, Helmet |
| **Database** | MongoDB (database name: `appointy`) |
| **AI** | OpenAI (symptom triage + tool-calling booking assistant) |
| **Services** | Cloudinary (images), Razorpay (payments), Resend (emails) |

---

## Getting started

### Prerequisites

- **Node.js 18+**
- **MongoDB** (Atlas or local)
- **Cloudinary** account (doctor/profile images)
- Optional: Razorpay, OpenAI, Resend API keys

### Installation

Clone the repository:

```bash
git clone https://github.com/thisisahmad/medslot.git
cd medslot
```

Create your environment file at the project root:

```bash
cp .env.example .env   # if .env.example exists, or create .env manually
```

Install dependencies and run each app in a **separate terminal**:

```bash
# Terminal 1 — API
cd backend && npm install && npm run server

# Terminal 2 — Patient app
cd frontend && npm install && npm run dev

# Terminal 3 — Admin / Doctor panel
cd admin && npm install && npm run dev
```

### Verify locally

| URL | Description |
|-----|-------------|
| http://localhost:4000 | API health (`API Working`) |
| http://localhost:5173 | Patient website |
| http://localhost:5174 | Admin / doctor login |

### First-time setup

1. Start the backend (MongoDB must be reachable).
2. Log in to the admin panel with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.
3. Add at least one doctor (requires Cloudinary).
4. Register a patient on the frontend and book an appointment.

---

## Environment variables

Create **`/.env`** at the repository root (never commit this file).

```env
# Backend
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net
JWT_SECRET=your_long_random_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=yourpassword

# Cloudinary
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_SECRET_KEY=

# Razorpay (optional in dev)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
CURRENCY=PKR

# OpenAI (symptom checker + booking assistant)
OPENAI_API_KEY=

# Resend (email notifications)
RESEND_API_KEY=
RESEND_FROM_EMAIL=MedSlot <onboarding@resend.dev>

# Vite (frontend + admin)
VITE_BACKEND_URL=http://localhost:4000
VITE_FRONTEND_URL=http://localhost:5173
VITE_ADMIN_URL=http://localhost:5174
VITE_RAZORPAY_KEY_ID=
VITE_CURRENCY=PKR
```

| App | How `.env` is loaded |
|-----|----------------------|
| Backend | `dotenv.config({ path: '../.env' })` in `server.js` |
| Frontend / Admin | `envDir: '..'` in each `vite.config.js` |

Only variables prefixed with `VITE_` are exposed to the browser.

---

## Project structure

```
medslot/
├── .env                 # Local secrets (gitignored)
├── backend/             # Express API
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
├── frontend/            # Patient React app
│   └── src/
│       ├── components/
│       ├── pages/
│       └── context/
└── admin/               # Admin + doctor React app
    └── src/
        ├── pages/Admin/
        └── pages/Doctor/
```

---

## API overview

Base URL: `http://localhost:4000` (or `VITE_BACKEND_URL`)

All responses follow: `{ success: boolean, message?: string, ...data }`

| Prefix | Purpose |
|--------|---------|
| `/api/user` | Patient auth, profile, booking, payments, reviews, AI chat |
| `/api/doctor` | Doctor list (public), doctor auth, appointments, reviews |
| `/api/admin` | Admin auth, doctors CRUD, all appointments, dashboard |
| `/api/ai` | Public AI symptom checker |

### Auth headers

| Role | Header |
|------|--------|
| Patient | `token: <jwt>` |
| Admin | `atoken: <jwt>` |
| Doctor | `Authorization: Bearer <jwt>` |

### Slot date format

Appointments use `day_month_year` without zero-padding (e.g. `4_7_2026` for 4 July 2026).

---

## Deployment

- **Frontend / Admin:** Vercel-ready (`vercel.json` in each app). Set `VITE_*` env vars on the host.
- **Backend:** Deploy to Railway, Render, Fly.io, etc. Set all backend env vars and point `VITE_BACKEND_URL` to the production API URL.

---

## Author

**Ahmad** — [github.com/thisisahmad](https://github.com/thisisahmad)

Repository: [github.com/thisisahmad/medslot](https://github.com/thisisahmad/medslot)

---

## License

This project is open source. See the repository for license details.
