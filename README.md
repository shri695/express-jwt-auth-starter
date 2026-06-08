# Express JWT Auth Starter

Minimal **Express.js REST API** demonstrating secure authentication with **JWT**, password hashing, and protected routes.

## Features

- User registration with `bcrypt` password hashing
- Login endpoint returning signed JWT
- Auth middleware for protected routes
- In-memory user store (easy to swap for MongoDB)
- Clean route separation (`/api/auth`, `/api/profile`)

## Tech Stack

`Node.js` · `Express.js` · `JWT` · `bcryptjs` · `REST API`

## Setup

```bash
git clone https://github.com/shri695/express-jwt-auth-starter.git
cd express-jwt-auth-starter
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Create user |
| POST | `/api/auth/login` | No | Get JWT token |
| GET | `/api/profile` | Yes | Protected user profile |
| GET | `/api/dashboard` | Yes | Protected dashboard data |

## Example (Postman / curl)

```bash
# Register
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Shri","email":"demo@example.com","password":"secret123"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"secret123"}'

# Protected route
curl http://localhost:4000/api/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Author

**Shrilakshmi Doijode** — [@shri695](https://github.com/shri695)
