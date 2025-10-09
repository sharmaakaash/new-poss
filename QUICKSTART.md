# 🚀 Quick Start Guide

Get your POS Website up and running in minutes!

## ✅ Prerequisites Check

Make sure you have:
- ✅ Node.js installed (v16+) - Check with: `node --version`
- ✅ npm installed - Check with: `npm --version`

## 📦 Step 1: Install Dependencies

### Option A: Install All at Once (Recommended)
```bash
npm run install:all
```

### Option B: Install Separately
```bash
# Install backend dependencies
cd server
npm install
cd ..

# Install frontend dependencies
cd client
npm install
cd ..
```

## 🎯 Step 2: Start the Development Servers

You'll need **TWO terminal windows** - one for backend, one for frontend.

### Terminal 1: Start Backend Server
```bash
cd server
npm run dev
```

You should see:
```
🚀 Server is running on port 3000
📍 Environment: development
🔗 Client URL: http://localhost:8080
```

### Terminal 2: Start Frontend Server
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:8080/
```

## 🌐 Step 3: Open Your Browser

Navigate to: **http://localhost:8080**

## 🧪 Step 4: Test the API

### Test Backend Health
Open your browser or use curl:
```bash
# Browser: http://localhost:3000/health

# Or use curl:
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-..."
}
```

### Test Projects API
```bash
# Browser: http://localhost:3000/api/projects

# Or use curl:
curl http://localhost:3000/api/projects
```

Expected response:
```json
{
  "success": true,
  "count": 1,
  "data": [...]
}
```

## 🎨 Project Structure Overview

```
poss-website/
├── client/          → Frontend (React + Vite) - Port 8080
│   ├── src/        → React components and pages
│   └── public/     → Static assets
│
└── server/         → Backend (Express.js) - Port 3000
    └── src/        → API routes and controllers
```

## 🔧 Common Commands

### Backend (from /server directory)
```bash
npm run dev      # Start development server with auto-reload
npm start        # Start production server
```

### Frontend (from /client directory)
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Root Level
```bash
npm run install:all    # Install all dependencies
npm run dev:client     # Start frontend
npm run dev:server     # Start backend
npm run build:client   # Build frontend
```

## ❓ Troubleshooting

### Port Already in Use

**Backend (Port 3000):**
```bash
# Edit server/.env and change:
PORT=3001
```

**Frontend (Port 8080):**
```bash
# Edit client/vite.config.ts
# Change the port in server.port
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
cd server
rm -rf node_modules package-lock.json
npm install

cd ../client
rm -rf node_modules package-lock.json
npm install
```

### Server Not Starting

1. Check if `.env` file exists in `/server`
2. Verify Node.js version: `node --version` (should be v16+)
3. Check for errors in terminal output
4. Ensure port 3000 is not in use

### Frontend Not Loading

1. Check if backend is running on port 3000
2. Check browser console for errors (F12)
3. Verify client is running on port 8080
4. Clear browser cache

## 📚 Next Steps

1. ✅ **Explore the API**: Check `server/README.md` for all endpoints
2. ✅ **Customize Frontend**: Edit files in `client/src/`
3. ✅ **Add Features**: See main `README.md` for enhancement ideas
4. ✅ **Connect Frontend to Backend**: Use fetch or axios to call APIs

## 🆘 Need Help?

- Check `README.md` for detailed documentation
- Check `server/README.md` for backend-specific info
- Check `client/README.md` for frontend-specific info

---

**Happy Coding! 🎉**

