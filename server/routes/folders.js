import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import {
  createFolder,
  renameFolder,
  moveFolder,
  deleteFolder,
  getFolders,
  hardDeleteFolder
} from '../controllers/folderController.js';

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// GET /folders - List folders
router.get('/', getFolders);

// POST /folders - Create folder
router.post('/', createFolder);

// PATCH /folders/:id - Rename folder
router.patch('/:id', renameFolder);

// PATCH /folders/:id/move - Move folder
router.patch('/:id/move', moveFolder);

// DELETE /folders/:id - Soft delete folder
router.delete('/:id', deleteFolder);

// DELETE /folders/:id/hard - Hard delete folder
router.delete('/:id/hard', hardDeleteFolder);

export default router;
