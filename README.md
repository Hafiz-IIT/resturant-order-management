# Restaurant Order Management

<p align="center"><strong>Full-Stack Restaurant Operations Backend</strong><br/><sub>Menu management, order lifecycle, feedback and protected administration.</sub></p>

<p align="center"><img src="https://img.shields.io/badge/stack-Node.js%20%7C%20Express%20%7C%20MongoDB-green" alt="Stack"/> <img src="https://img.shields.io/badge/auth-JWT%20%2B%20bcrypt-blue" alt="JWT and bcrypt"/> <img src="https://img.shields.io/badge/status-student%20software%20project-purple" alt="Status"/></p>

## What this is

A practical restaurant-management application developed as a software engineering project, with a Node.js/Express API and MongoDB persistence.

The repository is intentionally presented as a **working software project**, not as an AI product.

## Core workflow

```
Admin authentication
      ↓
Protected management routes
      ↓
Menu CRUD
      ↓
Customer order
      ↓
Order status lifecycle
      ↓
Feedback / operational records
```

## Implemented

- Node.js / Express backend
- MongoDB data layer
- REST API
- menu CRUD
- order creation and status management
- feedback handling
- JWT-based administrator login and protected management routes
- bcrypt password hashing and one-time bootstrap-token protection
- frontend integration structure where present

## Run locally

Install backend dependencies with `cd server && npm install`, configure `server/.env` from `.env.example`, and follow the backend setup instructions. Never commit production credentials.

## Portfolio value

This project demonstrates the earlier full-stack layer of the portfolio: API design, database-backed workflows, authentication and business-state management.

It complements the later AI/research repositories rather than competing with them.

## Boundary

This is a software project/prototype. No claim is made that it is a production restaurant deployment.

Related: [Smart City Management](https://github.com/Hafiz-IIT/Smart-City-Management-Management) · [~haf.s__ OS Core](https://github.com/Hafiz-IIT/hafs-os-core)
