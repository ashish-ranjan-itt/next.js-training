# TaskPro - Full Stack Task Management App

A modern, full-stack Task Management application built with Next.js 15, TypeScript, Tailwind CSS, Redux Toolkit, and Prisma ORM.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React, TypeScript, Tailwind CSS, Redux Toolkit
- **Backend:** Next.js API Routes, Next.js Middleware (Edge)
- **Database:** PostgreSQL via Prisma ORM
- **Authentication:** Custom JWT-based auth (httpOnly cookies), bcryptjs
- **Forms & Validation:** React Hook Form + Zod

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database running

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Copy the environment variables:
```bash
cp .env.example .env
```

3. Update the `.env` file with your actual database connection string and a secure JWT secret:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskmanager?schema=public"
JWT_SECRET="your-super-secret-key"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

4. Run Prisma migrations to set up the database schema:
```bash
npx prisma migrate dev --name init
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Authentication:** Register, Login, Logout with secure HTTP-only cookies
- **Protected Routes:** Middleware redirects unauthenticated users
- **Task Management:** Create, read, update, and delete tasks
- **Dashboard:** View task statistics and a daily motivational quote
- **Responsive Design:** Works on mobile, tablet, and desktop
- **Modern UI:** Dark mode, glassmorphism, animations

## Architecture

- `src/app/api`: Backend API routes handling authentication and task CRUD
- `src/components`: Reusable UI and layout components
- `src/lib`: Database, auth utilities, and API client configuration
- `src/redux`: State management slices and store setup
- `src/schemas`: Zod validation schemas shared between frontend and backend
