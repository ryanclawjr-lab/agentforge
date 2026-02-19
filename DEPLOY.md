# AgentForge - Vercel Deployment Guide

## Quick Deploy

Run these commands in the `agentforge` folder:

```bash
cd ~/.openclaw/workspace/agentforge

# Option 1: If logged in to Vercel CLI
vercel --prod

# Option 2: With token
vercel --prod --token=YOUR_TOKEN
```

## First Time Setup

1. **Login to Vercel:**
   ```bash
   vercel login
   ```
   Opens browser to authenticate.

2. **Deploy:**
   ```bash
   cd agentforge
   vercel --prod
   ```

## Manual Deploy (GitHub Integration)

1. Push to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/agentforge.git
   git push -u origin main
   ```

2. Import in Vercel Dashboard:
   - Go to vercel.com
   - "Add New..." → Project
   - Import from GitHub
   - Deploy

## Environment Variables

None required for basic deployment.

## Tech Stack
- Next.js 15 (App Router)
- React 18
- Tailwind CSS 4
- Framer Motion
- Zustand

---
Generated: 2026-02-19
