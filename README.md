# POS Machine Showcase Website

A modern, professional website for showcasing a Point of Sale (POS) machine project with a React frontend and Express.js backend.

## 🏗️ Project Structure

```
poss-website/
├── client/                 # React frontend (Vite + TypeScript)
│   ├── src/               # Source files
│   ├── public/            # Static assets
│   ├── package.json       # Frontend dependencies
│   └── README.md          # Frontend documentation
│
├── server/                # Express.js backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Custom middleware
│   │   ├── routes/        # API routes
│   │   └── index.js       # Server entry point
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
│
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Running

#### 1. Start the Backend Server

```bash
# Navigate to server directory
cd server

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

The backend will run on `http://localhost:3000`

#### 2. Start the Frontend

Open a new terminal:

```bash
# Navigate to client directory
cd client

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:8080`

## 📋 Features

### Frontend (React + Vite)
- ⚡ Fast development with Vite
- 🎨 Modern UI with Tailwind CSS
- 🧩 Component library with shadcn/ui
- 📱 Responsive design
- 🎭 Framer Motion animations
- 🔄 React Router for navigation
- 🔍 TypeScript for type safety

### Backend (Express.js)
- 🗄️ MongoDB database with Mongoose ODM
- 🛡️ Security headers with Helmet
- 🌐 CORS enabled
- 📝 Request logging with Morgan
- 🔧 Environment configuration
- ⚠️ Global error handling
- 📡 RESTful API structure
- 🔄 Auto-reload with Nodemon
- 🌱 Database seeding script

## 🔌 API Endpoints

### Health Check
- `GET /health` - Server health status

### Projects API
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project

### Example API Response

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "title": "POS Machine System",
      "description": "A modern Point of Sale system...",
      "features": ["Touch screen interface", "Inventory management", ...],
      "technologies": ["React", "Node.js", "Express", ...],
      "status": "completed"
    }
  ]
}
```

## 🛠️ Development

### Backend Development

```bash
cd server
npm run dev    # Start with auto-reload
npm start      # Start production server
```

### Frontend Development

```bash
cd client
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🌍 Environment Variables

### Backend (.env)
```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:8080
```

### Frontend
The frontend is configured to run on port 8080 (see `client/vite.config.ts`)

## 📦 Tech Stack

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI)
- **Animations:** Framer Motion
- **Routing:** React Router
- **State Management:** TanStack Query

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Security:** Helmet, CORS
- **Logging:** Morgan
- **Environment:** dotenv
- **Development:** Nodemon

## 🎯 Project Purpose

This website is designed to showcase a POS (Point of Sale) machine project with:
- Professional presentation of project features
- Photo gallery of the POS system
- Demonstration of how the system works
- Technical details and specifications
- Modern, responsive design

## 📝 Next Steps

### Recommended Enhancements

**Backend:**
- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement authentication & authorization
- [ ] Add file upload for project images
- [ ] Input validation with express-validator
- [ ] API documentation with Swagger
- [ ] Unit and integration tests

**Frontend:**
- [ ] Connect to backend API
- [ ] Create project showcase pages
- [ ] Add image gallery component
- [ ] Implement contact form
- [ ] Add animations and transitions
- [ ] SEO optimization

## 🤝 Contributing

1. Make changes in your feature branch
2. Test both frontend and backend
3. Ensure no errors in console
4. Submit your changes

## 📄 License

ISC

---

**Happy Coding! 🚀**

