# MongoDB Integration Guide

## ✅ Database Connection Status

Your MongoDB database is successfully connected to the application!

### Connection Details
- **Database Provider**: MongoDB Atlas
- **Cluster**: poss.ukiw7zo.mongodb.net
- **Database Name**: poss_website
- **Connection Status**: ✅ Connected

## 📊 Database Schema

### Project Model

The `Project` model represents POS machine projects with the following schema:

```javascript
{
  title: String (required, max 100 chars),
  description: String (required, max 1000 chars),
  features: [String],
  technologies: [String],
  images: [String],
  status: String (enum: 'planning', 'in-progress', 'completed', 'archived'),
  category: String (enum: 'pos', 'hardware', 'software', 'other'),
  demoUrl: String,
  githubUrl: String,
  startDate: Date,
  endDate: Date,
  isPublished: Boolean,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔌 API Endpoints

### 1. Get All Projects
```bash
GET http://localhost:5000/api/projects
```

**Query Parameters:**
- `status` - Filter by status (planning, in-progress, completed, archived)
- `category` - Filter by category (pos, hardware, software, other)
- `isPublished` - Filter by published status (true/false)

**Example:**
```bash
curl http://localhost:5000/api/projects?status=completed&isPublished=true
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "68e7717cb81a7b2b59dbd1c6",
      "title": "POS Machine System",
      "description": "A modern Point of Sale system...",
      "features": [...],
      "technologies": [...],
      "status": "completed",
      "category": "pos",
      "isPublished": true,
      "createdAt": "2025-01-09T...",
      "updatedAt": "2025-01-09T..."
    }
  ]
}
```

### 2. Get Project by ID
```bash
GET http://localhost:5000/api/projects/:id
```

**Example:**
```bash
curl http://localhost:5000/api/projects/68e7717cb81a7b2b59dbd1c6
```

### 3. Create New Project
```bash
POST http://localhost:5000/api/projects
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New POS System",
  "description": "Description of the new POS system",
  "features": ["Feature 1", "Feature 2"],
  "technologies": ["React", "Node.js"],
  "status": "in-progress",
  "category": "pos",
  "isPublished": true
}
```

**Example with curl:**
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New POS System",
    "description": "A cutting-edge POS solution",
    "features": ["Cloud-based", "Real-time sync"],
    "technologies": ["React", "Node.js", "MongoDB"],
    "status": "in-progress",
    "category": "pos"
  }'
```

### 4. Update Project
```bash
PUT http://localhost:5000/api/projects/:id
Content-Type: application/json
```

**Example:**
```bash
curl -X PUT http://localhost:5000/api/projects/68e7717cb81a7b2b59dbd1c6 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "endDate": "2025-01-09"
  }'
```

### 5. Delete Project
```bash
DELETE http://localhost:5000/api/projects/:id
```

**Example:**
```bash
curl -X DELETE http://localhost:5000/api/projects/68e7717cb81a7b2b59dbd1c6
```

## 🌱 Database Seeding

To populate the database with sample data:

```bash
npm run seed
```

This will:
1. Clear all existing projects
2. Insert sample POS machine project data
3. Display the seeded project IDs

## 🛠️ Working with MongoDB

### Using MongoDB Compass (GUI)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect using the connection string:
   ```
   mongodb+srv://saurav:Y2AdYUz30yeQ1nNu@poss.ukiw7zo.mongodb.net/
   ```
3. Select database: `poss_website`
4. Browse collections: `projects`

### Using MongoDB Shell

```bash
# Connect to your database
mongosh "mongodb+srv://poss.ukiw7zo.mongodb.net/" --username saurav

# Switch to database
use poss_website

# View all projects
db.projects.find().pretty()

# Count projects
db.projects.countDocuments()

# Find by status
db.projects.find({ status: "completed" })
```

## 📝 Common Operations

### Add a New Project via Code

```javascript
import Project from './models/Project.model.js';

const newProject = await Project.create({
  title: "Mobile POS Terminal",
  description: "Portable POS solution for on-the-go sales",
  features: ["Wireless", "Battery powered", "Compact design"],
  technologies: ["React Native", "Node.js"],
  status: "planning",
  category: "hardware"
});
```

### Query Projects

```javascript
// Get all completed projects
const completedProjects = await Project.find({ status: 'completed' });

// Get projects with pagination
const projects = await Project.find()
  .sort({ createdAt: -1 })
  .limit(10)
  .skip(0);

// Search by title
const searchResults = await Project.find({
  title: { $regex: 'POS', $options: 'i' }
});
```

### Update a Project

```javascript
const updatedProject = await Project.findByIdAndUpdate(
  projectId,
  { status: 'completed', endDate: new Date() },
  { new: true, runValidators: true }
);
```

### Delete a Project

```javascript
await Project.findByIdAndDelete(projectId);
```

## 🔒 Security Notes

⚠️ **Important**: The MongoDB credentials are currently stored in the `.env` file. Make sure:

1. ✅ `.env` is in `.gitignore` (already configured)
2. ✅ Never commit credentials to version control
3. ✅ Use environment variables in production
4. ✅ Rotate credentials periodically
5. ✅ Use IP whitelisting in MongoDB Atlas

## 🚀 Next Steps

1. **Add Validation**: Implement express-validator for input validation
2. **Add Indexes**: Create indexes for frequently queried fields
3. **Add Pagination**: Implement pagination for large datasets
4. **Add Search**: Implement full-text search functionality
5. **Add Aggregation**: Use MongoDB aggregation for analytics
6. **Add Backup**: Set up automated backups in MongoDB Atlas

## 📚 Resources

- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [MongoDB Query Operators](https://docs.mongodb.com/manual/reference/operator/query/)

---

**Database is ready to use! 🎉**

