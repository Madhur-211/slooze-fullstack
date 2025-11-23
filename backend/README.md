# Backend (NestJS) – Slooze Food Ordering API

## 📌 Overview

This is the backend for the Slooze Food Ordering App.
It includes:

- User Authentication (JWT)
- Restaurants & Menu
- Orders
- Role-based Access (member, manager, admin)

---

## 📦 Tech Stack

- NestJS
- PostgreSQL
- TypeORM / Prisma (whichever you used)
- Passport JWT

---

## 🚀 How to Run the Backend

### 1️⃣ Install dependencies

```bash
cd backend
npm install
2️⃣ Configure environment variables
Create a .env file:

ini
Copy code
DATABASE_URL=postgresql://postgres:password@localhost:5432/slooze
JWT_SECRET=your-secret
3️⃣ Run database migrations / seed data
(If you have seeds)

bash
Copy code
npm run seed
4️⃣ Start the server
bash
Copy code
npm run start:dev
API will run at:

arduino
Copy code
http://localhost:3001
🔑 Sample Login Accounts
makefile
Copy code
Admin
email: admin@slooze.com
password: password123

Manager
email: manager@slooze.com
password: password123

Member
email: user@slooze.com
password: password123
📘 API Endpoints Summary
AUTH
POST /auth/login

POST /auth/register

RESTAURANTS
GET /restaurants

GET /restaurants/:id

ORDERS
GET /orders

POST /orders

POST /orders/:id/checkout

POST /orders/:id/cancel

✔ Implemented
JWT Auth

Restaurants list & menu

Create order

Checkout / Cancel

Role permissions

❌ Not Implemented (if any)
Payment

Admin panel
```
