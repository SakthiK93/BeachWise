# BeachWise — Production Deployment Guide

This guide covers deploying BeachWise to production with zero hosting costs using MongoDB Atlas, Render (Backend API), and Vercel (Frontend Client).

---

## 1. MongoDB Atlas Configuration

1. Create a free shared cluster (`M0 Sandbox`) on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a Database User (e.g. `beachwise_admin`) with Read/Write privileges.
3. In **Network Access**, add `0.0.0.0/0` (Allow Access from Anywhere) to permit requests from cloud hosting providers.
4. Copy the connection string URI:
   ```
   mongodb+srv://<username>:<password>@cluster0.mongodb.net/beachwise?retryWrites=true&w=majority
   ```

---

## 2. Backend API Deployment (Render.com)

1. Sign up on [Render](https://render.com) and click **New +** ➔ **Web Service**.
2. Connect your Git repository containing the project.
3. Configure the service settings:
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Add Environment Variables:
   - `PORT`: `5000`
   - `MONGO_URI`: *(Your MongoDB Atlas connection URI)*
   - `JWT_SECRET`: *(A secure 32+ character string)*
5. Click **Create Web Service**. Note the deployed backend URL (e.g. `https://beachwise-api.onrender.com`).

---

## 3. Frontend Deployment (Vercel)

1. Sign up on [Vercel](https://vercel.com) and click **Add New...** ➔ **Project**.
2. Select your Git repository.
3. Configure the project:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy the application.
5. In `frontend/vercel.json` (or single page rewrite configuration), ensure all routes route to `/index.html`:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

---

## 4. Post-Deployment Verification

1. Verify backend health check: Visit `https://your-backend.onrender.com/` — it should return `{ "message": "BeachWise Backend is Running!" }`.
2. Verify live safety score: Visit `https://your-backend.onrender.com/api/safety/overview`.
3. Open frontend URL and verify registration, login, beach explore, live safety score, AI trip planner, and complaints tracking.
