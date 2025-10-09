import express from 'express';
import projectRoutes from './project.routes.js';
import contactRoutes from './contact.routes.js';

const router = express.Router();

// API routes
router.use('/projects', projectRoutes);
router.use('/contacts', contactRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'POS Website API',
    version: '1.0.0',
    availableRoutes: [
      '/api/projects',
      '/api/contacts'
    ]
  });
});

export default router;

