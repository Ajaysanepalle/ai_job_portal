# Git Push Guide - AI Job Portal

## Step 1: Check if Git is initialized

```bash
cd c:\Users\ajayk\OneDrive\Desktop\Job_portal\ai-job-portal
git status
```

If you see an error like "not a git repository", run:
```bash
git init
```

## Step 2: Configure Git (first time only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Check current files

```bash
git status
```

You should see all your modified/new files in red.

## Step 4: Add all files

```bash
git add .
```

## Step 5: Create a commit

```bash
git commit -m "Setup Render + Cloudflare D1 deployment"
```

Or with more detail:
```bash
git commit -m "Configure Render + Cloudflare D1 deployment

- Added frontend Render configuration
- Added backend Cloudflare D1 support
- Updated API to use environment variables
- Added deployment guides and schema"
```

## Step 6: Create GitHub repository (if not done)

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository:
   - Name: `ai-job-portal`
   - Description: "AI-powered job portal with resume matching"
   - Public or Private
   - **Do NOT initialize with README** (we already have files)
   - Click **Create repository**

## Step 7: Add remote and push

```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-job-portal.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 8: Verify push was successful

Go to `https://github.com/YOUR_USERNAME/ai-job-portal` and you should see your code!

---

## What Gets Pushed

### ✅ These files WILL be pushed:
- `frontend/` - React code
- `backend/` - FastAPI code
- `ARCHITECTURE.md` - Architecture guide
- `DEPLOYMENT.md` - Deployment guide
- `D1_SCHEMA.sql` - Database schema
- `render.yaml` - Render configuration
- `requirements.txt` - Python dependencies
- `package.json` - Node dependencies

### ❌ These files WON'T be pushed (ignored):

Create a `.gitignore` file:

```bash
echo "
node_modules/
.env
.env.local
__pycache__/
*.pyc
.pytest_cache/
dist/
build/
.DS_Store
" > .gitignore

git add .gitignore
git commit -m "Add gitignore"
```

---

## If you already have a remote set up

Check your current remote:
```bash
git remote -v
```

If the URL is wrong, update it:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/ai-job-portal.git
```

---

## Quick Push After Changes

Once everything is set up, just do:

```bash
git add .
git commit -m "Your commit message"
git push
```

---

## Troubleshooting

### Error: "fatal: not a git repository"
```bash
git init
git remote add origin https://github.com/YOUR_USERNAME/ai-job-portal.git
```

### Error: "refused to merge unrelated histories"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error: "authentication failed"
Use a **Personal Access Token** instead of password:
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (check `repo` scope)
3. Use token as password when prompted

### Want to check what will be pushed?
```bash
git status
git diff --cached
```

---

## After Push - What's Next?

1. Go to Render dashboard
2. Create new **Web Service** for frontend
3. Connect to GitHub repo → Select branch
4. Add environment variables → Deploy
5. Create another Web Service for backend
6. Set Cloudflare environment variables → Deploy

Your app will auto-deploy whenever you push to main! 🚀
