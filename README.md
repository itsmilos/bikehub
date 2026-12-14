# BikeHub

**BikeHub** is a full-stack e-commerce platform built for cycling enthusiasts, featuring a modern storefront and a headless commerce backend powered by Medusa.js.

The project follows a decoupled architecture, separating the customer-facing storefront from the commerce infrastructure to provide flexibility, scalability, and maintainability.

## Tech Stack

### Storefront
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Medusa JS SDK
- Stripe.js

### Backend
- Medusa.js v2
- Node.js
- TypeScript
- PostgreSQL 16
- Stripe Payment Provider

### Infrastructure & Tools
- Docker
- Docker Compose
- Turborepo
- npm

## Project Structure

```text
bikehub/
├── backend/
│   ├── apps/
│   │   └── backend/
│   │       ├── src/
│   │       ├── medusa-config.ts
│   │       └── package.json
│   └── package.json
│
├── storefront/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── docker-compose.yml
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm 10.9.8
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/itsmilos/bikehub.git
cd bikehub
```

### 2. Start PostgreSQL

Start the PostgreSQL database using Docker Compose:

```bash
docker compose up -d
```

The database configuration:

| Setting | Value |
|---|---|
| Database | bikehub |
| Username | postgres |
| Password | postgres |
| Port | 5432 |
| PostgreSQL Version | 16 |

### 3. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables for Medusa in the backend application environment file.

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/bikehub

STORE_CORS=http://localhost:8000
ADMIN_CORS=http://localhost:9000
AUTH_CORS=http://localhost:8000,http://localhost:9000

JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

STRIPE_API_KEY=your-stripe-secret-key
```

Adjust the CORS origins to match your local development URLs.

Start the Medusa backend:

```bash
npm run backend:dev
```

### 4. Configure the Storefront

Open another terminal and navigate to the storefront directory:

```bash
cd storefront
```

Install dependencies:

```bash
npm install
```

Configure the storefront environment variables according to the Medusa API and Stripe integration.

Start the development server:

```bash
npm run dev
```

## Development

### Backend Commands

Run from the `backend/` directory.

| Command | Description |
|---|---|
| `npm run backend:dev` | Start the Medusa backend |
| `npm run build` | Build backend workspaces |
| `npm run start` | Start production services |
| `npm run lint` | Run linting |
| `npm run test` | Run tests |
| `npm run backend:seed` | Run backend seed task |

### Storefront Commands

Run from the `storefront/` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Payments

BikeHub integrates Stripe through Medusa's payment provider architecture.

The backend uses the Medusa Stripe payment provider, while the storefront includes Stripe.js and React Stripe.js for payment-related functionality.

A valid Stripe API key is required for payment integration.

## Architecture

BikeHub uses a headless commerce architecture:

- **Storefront:** Handles the customer-facing shopping experience.
- **Medusa Backend:** Manages commerce operations and business logic.
- **PostgreSQL:** Provides persistent data storage.
- **Stripe:** Handles payment processing.

This separation allows the storefront and backend to evolve independently while communicating through the Medusa API.

## License

This project is currently maintained as a personal development project.
