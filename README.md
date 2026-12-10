# GoTicket — Node.js Ticket Booking Demo

A responsive demo application for browsing and booking **movie, train and bus** tickets. It uses Node.js + Express for the server and vanilla HTML/CSS/JavaScript for the frontend.

## Requirements

- Node.js 18 or later
- npm (included with Node.js)

## Project structure

```text
ticket-booking-node/
├── package.json
├── server.js
└── public/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Run locally

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

For development with Node's watch mode:

```bash
npm run dev
```

## API endpoints

- `GET /api/health` — basic server health check
- `POST /api/bookings` — creates a demo booking

Example request:

```bash
curl -X POST http://localhost:3000/api/bookings \\
  -H "Content-Type: application/json" \\
  -d '{"category":"movies","item":"The Last Orbit","date":"2026-11-13","quantity":2,"customerName":"Alex"}'
```

## Important

This is a starter/demo project. The listings and prices are sample data, and bookings are not stored permanently. It does not connect to live cinema, railway, bus inventory or payment providers. For production, add a database, authentication, server-side validation, inventory/seat locking, payment integration and booking notifications.
