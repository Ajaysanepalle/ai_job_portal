# Deployment Guide: Render + Cloudflare D1

## 1. Create Cloudflare D1 Database

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages** → **D1**
3. Click **Create database**
4. Name it (e.g., `ai-job-portal`)
5. Copy the **Database ID** from the database overview

## 2. Get Cloudflare API Token

1. Go to **My Profile** → **API Tokens**
2. Create a token with permissions:
   - `D1` - Read & Write
   - `Account Settings` - Read
3. Copy the **API Token**

## 3. Find Your Account ID

1. In Cloudflare dashboard, go to **Overview**
2. Copy the **Account ID** from the right sidebar

## 4. Deploy Backend on Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → Create **New Web Service**
3. Connect your repository
4. Set Environment Variables:
   ```
   CLOUDFLARE_ACCOUNT_ID=<your-account-id>
   CLOUDFLARE_D1_DATABASE_ID=<your-database-id>
   CLOUDFLARE_API_TOKEN=<your-api-token>
   SECRET_KEY=<generate-random-string>
   FRONTEND_URL=<your-frontend-url>
   ```
5. Build Command: `pip install -r backend/requirements.txt`
6. Start Command: `uvicorn backend.app.main:app --host 0.0.0.0 --port 10000`

## 5. Update Frontend

- Set `VITE_API_URL` to your Render backend URL

## Free Tier Limits (Cloudflare D1)
- ✅ Free: Up to 3 databases, 1GB storage each
- ✅ Free: Unlimited API requests
- Perfect for development and small apps!
