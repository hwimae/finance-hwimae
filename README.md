# Finance Project - Personal Money Manager

Finance Project is a personal finance management application built for the Junior Fullstack Developer Take-home Assignment.

The application allows users to manage their personal expenses, categories, budgets, finance groups, and view an overview of their spending activities.

## Overview

This project was developed by separating and simplifying two existing codebases:

* **Backend**: based on `hwimae-web/backend`, then refactored into a finance-only backend using Express.js, TypeScript, Prisma, and PostgreSQL.
* **Frontend**: based on the UI foundation from `moniagent/frontend`, then adapted to work with the new finance backend and removed all AI-related features.

The goal of this project is to focus on the core requirements of a personal money manager application, while keeping the codebase clear, maintainable, and easy to extend.

## Current Scope

The current version focuses on the following core features:

* User registration and login with JWT authentication
* Expense category management
* Expense management
* Budget setup
* Finance groups with basic permission handling
* Spending overview dashboard

## Out of Scope

The following features are intentionally removed or not included in this version:

* AI chat
* AI financial advice
* Story or recommendation modules from the original project
* Non-finance-related modules from previous codebases

## Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* PostgreSQL
* JWT Authentication

### Frontend

* Next.js App Router
* TypeScript
* React
* Tailwind CSS

## Project Structure

```text
finance-project/
  backend/    # Express + TypeScript + Prisma + PostgreSQL
  frontend/   # Next.js App Router frontend
  docs/       # Additional documentation if needed
```

## Requirements

Before running the project, make sure you have installed:

* Node.js 18+
* pnpm 9+ for backend
* npm 10+ for frontend
* PostgreSQL

## Backend Setup

Install backend dependencies:

```powershell
pnpm --dir backend install
```

Create the backend environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

Update `backend/.env` with your local configuration:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/finance_project?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

Generate Prisma Client:

```powershell
pnpm --dir backend prisma:generate
```

Run database migration:

```powershell
pnpm --dir backend prisma:migrate -- --name init-finance-project
```

Start the backend development server:

```powershell
pnpm --dir backend dev
```

The backend runs by default at:

```text
http://localhost:4000
```

## Frontend Setup

Install frontend dependencies:

```powershell
npm --prefix frontend install
```

Create the frontend environment file:

```powershell
Copy-Item frontend/.env.example frontend/.env.local
```

Update `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Start the frontend development server:

```powershell
npm --prefix frontend run dev
```

The frontend runs by default at:

```text
http://localhost:3000
```

## Quick Check Commands

### Backend

```powershell
pnpm --dir backend typecheck
pnpm --dir backend build
pnpm --dir backend test
```

### Frontend

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Deployment Notes

* The backend returns the authentication token as `accessToken`.
* The frontend includes an adapter to transform the backend response into the shape required by the UI.
* The frontend communicates with the backend through the `/auth/*` and `/finance/*` routes.
* Newly registered accounts are activated immediately to match the personal finance application flow.
* This project was created as a new standalone project from existing source code foundations, without directly modifying the original repositories.

### Free Deployment Limitation

The backend is deployed using a free hosting plan. Because of this, the server may be automatically stopped or put into sleep mode after a period of inactivity.

When accessing the application after it has not been used for a while, the first request to the backend may take longer than usual while the server starts again. After the backend is awake, the application should work normally.

This is a limitation of the free deployment environment, not an application error.

## Main Features

### Authentication

Users can register and log in using JWT-based authentication.

### Expense Categories

Users can create and manage categories for their expenses.

### Expenses

Users can create, update, and manage personal expense records.

### Budgets

Users can set budgets to control and monitor their spending.

### Finance Groups

The application supports finance groups with basic permission handling.

### Spending Overview

Users can view an overview of their spending activities through the dashboard.

## Notes

This project prioritizes the core features required for a money manager application. Some advanced features may be improved or extended in future versions, such as:

* More detailed analytics
* Recurring transactions
* Income management
* Export reports
* Advanced role-based permissions
* Better dashboard visualization

## Author

Mai Tiến Huy
