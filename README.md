# Members Only

A private clubhouse where anyone can read messages, but only club members can see who wrote them. Built with Node.js, Express, PostgreSQL and Passport.js as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-members-only).

**Live site:** https://members-only-w5t2.onrender.com

## Roles

| Role | Can do |
|---|---|
| Visitor | Read messages (authors and dates hidden) |
| User | Sign up, log in, create messages |
| Member | Everything above, plus see authors and dates |
| Admin | Everything above, plus delete messages |

## Features

- Sign-up with validation and bcrypt password hashing
- Login/logout with Passport.js, sessions stored in PostgreSQL
- Secret passcode to join the club (member) or become an admin
- Author and date are removed on the server for non-members
- Admin-only message deletion, enforced on the server

## Tech

Node.js, Express, EJS, PostgreSQL, Passport.js, bcryptjs, express-validator, express-session

## Run locally

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/YOUR_USERNAME/members-only.git
   cd members-only
   npm install
   ```
2. Create a PostgreSQL database and the tables:
   ```bash
   psql -U postgres -c "CREATE DATABASE members_only;"
   psql -U postgres -d members_only -f db/schema.sql
   ```
3. Copy `.env.example` to `.env` and fill in your own values.
4. Start the app:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Secret used to sign session cookies |
| `CLUB_PASSCODE` | Passcode to become a member |
| `ADMIN_PASSCODE` | Passcode to become an admin |

## Getting a member or admin account

Sign up, log in, then visit `/join` and enter the passcode. The real passcodes are kept secret in the environment variables.
