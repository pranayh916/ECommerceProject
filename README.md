# ECommerceProject

A full-stack e-commerce application with a React (Vite) frontend and a .NET Web API backend.

## Project Structure

```
ECommerceProject/
├── ECommerceFrontend/   # React + Vite frontend
└── ECommerce/           # .NET Web API backend
```

## Tech Stack

**Frontend**
- React
- Vite
- JavaScript (JSX)

**Backend**
- ASP.NET Core Web API (C#)
- Entity Framework Core (Migrations, DbContext)
- Layered architecture: Controllers → Services → Repositories → Models

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [.NET SDK](https://dotnet.microsoft.com/download) (v8 or higher recommended)
- SQL Server (or the database configured in `appsettings.json`)

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd ECommerce
   ```
2. Create your own `appsettings.Development.json` (this file is git-ignored) with your local database connection string:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "your-connection-string-here"
     }
   }
   ```
3. Restore dependencies and apply migrations:
   ```bash
   dotnet restore
   dotnet ef database update
   ```
4. Run the API:
   ```bash
   dotnet run
   ```

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd ECommerceFrontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the app at the local URL shown in the terminal (usually `http://localhost:5173`).

## Folder Overview

### Backend (`ECommerce/`)
- `Controllers/` — API endpoints
- `Services/` — Business logic
- `Repositories/` — Data access layer
- `Models/` — Database entity models
- `DTOs/` — Data transfer objects for requests/responses
- `Data/` — DbContext and database seeding
- `Migrations/` — EF Core migrations
- `Middleware/` — Custom middleware (exception handling, logging)

### Frontend (`ECommerceFrontend/`)
- `src/pages/` — Application pages (Home, Products, Cart, Admin panels, etc.)
- `src/Components/` — Reusable UI components
- `src/services/` — API service calls
- `src/assets/` — Images and static assets
## Notes
- Do not commit `appsettings.Development.json`, `.env`, `node_modules/`, `bin/`, or `obj/` — these are already excluded via `.gitignore`.
- Keep sensitive credentials (database passwords, API keys) out of version control.
