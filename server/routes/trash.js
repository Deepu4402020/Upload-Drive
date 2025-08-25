import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import {
  getTrash,
  restoreFile,
  restoreFolder
} from '../controllers/trashController.js';

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// GET /trash - Get trash items
router.get('/', getTrash);

// POST /restore/file/:id - Restore file from trash
router.post('/restore/file/:id', restoreFile);

// POST /restore/folder/:id - Restore folder from trash
router.post('/restore/folder/:id', restoreFolder);

export default router;
