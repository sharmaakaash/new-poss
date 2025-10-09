import express from 'express';
import * as projectController from '../controllers/project.controller.js';

const router = express.Router();

// GET all projects
router.get('/', projectController.getAllProjects);

// GET single project by id
router.get('/:id', projectController.getProjectById);

// POST create new project
router.post('/', projectController.createProject);

// PUT update project by id
router.put('/:id', projectController.updateProject);

// DELETE project by id
router.delete('/:id', projectController.deleteProject);

export default router;

