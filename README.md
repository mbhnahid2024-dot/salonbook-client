# SalonBook Client

Next.js (App Router, TypeScript) frontend for **SalonBook**, a salon appointment booking platform.

## Features

- Home: banner, featured services, categories, how-it-works
- Browse services: search by name, category filter, price sorting
- Better Auth: email/password + Google, role-based redirect, persistent sessions
- Protected service details with appointment booking and live slot availability
- Customer dashboard: overview, appointments (cancel / Stripe Pay Now), payment history, profile
- Admin dashboard: overview, services CRUD with image upload, appointments, users (block/unblock), transactions
- React Hook Form + Zod validation, Sonner toasts, loaders, confirmation dialogs, fully responsive

## Tech Stack

Next.js, TypeScript, Tailwind CSS, Better Auth, React Hook Form, Zod, Sonner, Lucide React

## Installation

    npm install
    copy .env.example .env.local

## Run locally

    npm run dev      (http://localhost:3000, the server must run on SERVER_URL)

## Environment variables (names only)

SERVER_URL

## Links

- Live Site: <https://salonbook-client-xi.vercel.app/>
- Client Repo: <https://github.com/mbhnahid2024-dot/salonbook-client.git>
- Server Repo: <https://github.com/mbhnahid2024-dot/salonbook-server.git>
