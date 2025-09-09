# Angular + .NET CRUD con SQL Server

## Requisitos
- Node.js 22.x
- Angular CLI
- .NET 8 SDK
- SQL Server (local o remoto)

## Backend
```bash
cd backend/MiApi
dotnet restore
dotnet ef migrations add Init
dotnet ef database update
dotnet run
```

## Frontend
```bash
cd frontend/mi-app
npm install
ng serve
```

## Endpoints principales
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/check
- CRUD /api/products
```