import express from 'express';
import * as contactController from '../controllers/contact.controller.js';

const router = express.Router();

// Public route - Submit contact form
router.post('/', contactController.createContact);

// Admin routes (for future use with authentication)
router.get('/', contactController.getAllContacts);
router.get('/stats', contactController.getContactStats);
router.get('/:id', contactController.getContactById);
router.patch('/:id/status', contactController.updateContactStatus);
router.delete('/:id', contactController.deleteContact);

export default router;

