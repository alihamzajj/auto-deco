# Art Deco Auto Backend

Node.js + Express backend for the frontend in `../frontend`.

## Features

- Cars listing with filtering/sorting
- Car details with view tracking
- Register/login/forgot-password endpoints
- Profile read/update
- My listings CRUD (create, mark sold, delete)
- Buy car / My purchases
- Favorites read/toggle
- MongoDB persistence (Mongoose ODM)

## Setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in your MongoDB URI
npm run dev
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 4000) |
| `CORS_ORIGIN` | No | Allowed CORS origin (default: `http://localhost:8080`) |
| `MONGODB_URI` | **Yes** | MongoDB connection string |

## Base URL

`http://localhost:4000/api`

## Endpoints

- `GET /health`
- `GET /cars`
- `GET /cars/:id`
- `POST /cars/:id/buy`
- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/forgot-password`
- `GET /me/profile`
- `PATCH /me/profile`
- `GET /me/listings`
- `POST /me/listings`
- `PATCH /me/listings/:id/sold`
- `DELETE /me/listings/:id`
- `GET /me/favorites`
- `POST /me/favorites/:carId/toggle`
- `GET /me/purchases`
