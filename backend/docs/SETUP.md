# Environment Setup Guide

## Prerequisites
- **Node.js**: v18.x or v20.x
- **PostgreSQL**: 14+
- **Redis**: 6+

## 1. Install Dependencies
```bash
npm install
```

## 2. Environment Configuration
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Ensure the following variables are correctly configured:
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `JWT_SECRET`, `JWT_REFRESH_SECRET`: Secure random strings
- `EMAIL_PROVIDER`, `SMS_PROVIDER`: Set to `mock` for local development

## 3. Database Initialization
Run Prisma migrations to build the schema:
```bash
npx prisma migrate dev
```

Seed the database with default Admin user, categories, etc.:
```bash
npm run seed
```
*(Check `prisma/seed.js` for default credentials).*

## 4. Running the Server
**Development Mode (Nodemon):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

## 5. Explore
- **API Documentation**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **Health Check**: [http://localhost:3000/health](http://localhost:3000/health)

## Socket.IO
The WebSocket server binds automatically to the HTTP server port (3000). Connect your client using standard `socket.io-client`.
