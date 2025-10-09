# POS Website Backend

Express.js backend server for the POS machine showcase website.

## Features

- ✅ Express.js server with modern ES6+ syntax
- ✅ MongoDB database integration with Mongoose
- ✅ CORS enabled for frontend communication
- ✅ Security headers with Helmet
- ✅ Request logging with Morgan
- ✅ Environment variable configuration
- ✅ Error handling middleware
- ✅ RESTful API structure
- ✅ Full CRUD operations for projects
- ✅ Database seeding script

## Project Structure

```
server/
├── src/
│   ├── config/           # Configuration files
│   │   └── database.js   # MongoDB connection
│   ├── controllers/      # Request handlers
│   │   └── project.controller.js
│   ├── middleware/       # Custom middleware
│   │   └── errorHandler.js
│   ├── models/          # Mongoose models
│   │   └── Project.model.js
│   ├── routes/          # API routes
│   │   ├── index.js
│   │   └── project.routes.js
│   ├── scripts/         # Utility scripts
│   │   └── seed.js      # Database seeding
│   └── index.js         # App entry point
├── .env                 # Environment variables
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Copy .env.example to .env and update values if needed
cp .env.example .env
```

4. Seed the database with sample data:
```bash
npm run seed
```

### Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

## API Endpoints

### Health Check
- **GET** `/health` - Check server status

### Projects
- **GET** `/api/projects` - Get all projects (supports filtering by status, category, isPublished)
- **GET** `/api/projects/:id` - Get project by ID
- **POST** `/api/projects` - Create new project
- **PUT** `/api/projects/:id` - Update project by ID
- **DELETE** `/api/projects/:id` - Delete project by ID

### Example Response

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "title": "POS Machine System",
      "description": "A modern Point of Sale system...",
      "features": [...],
      "technologies": [...],
      "images": [...],
      "status": "completed"
    }
  ]
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment (development/production) | development |
| `CLIENT_URL` | Frontend URL for CORS | http://localhost:8080 |
| `MONGODB_URI` | MongoDB connection string | (required) |
| `DB_NAME` | Database name | poss_website |

## Development

### Adding New Routes

1. Create a new route file in `src/routes/`
2. Create corresponding controller in `src/controllers/`
3. Import and use the route in `src/routes/index.js`

### Error Handling

Use the `ApiError` class for custom errors:

```javascript
import { ApiError } from '../middleware/errorHandler.js';

throw new ApiError(404, 'Resource not found');
```

## Future Enhancements

- [x] Database integration (MongoDB) ✅
- [ ] Authentication & Authorization
- [ ] File upload for project images
- [ ] Input validation with express-validator
- [ ] Rate limiting
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests
- [ ] Pagination for large datasets
- [ ] Search functionality

## License

ISC

