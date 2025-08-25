import express from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth.js';
import {
  uploadFile,
  renameFile,
  moveFile,
  deleteFile,
  downloadFile,
  getFiles,
  hardDeleteFile
} from '../controllers/fileController.js';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 100 * 1024 * 1024
  }
});

// All routes require authentication
router.use(requireAuth);

// GET /folders/:id/files - List files in folder
router.get('/folders/:id/files', getFiles);

// POST /files/upload - Upload file
router.post('/upload', upload.single('file'), uploadFile);

// PATCH /files/:id - Rename file
router.patch('/:id', renameFile);

// PATCH /files/:id/move - Move file
router.patch('/:id/move', moveFile);

// DELETE /files/:id - Soft delete file
router.delete('/:id', deleteFile);

// DELETE /files/:id/hard - Hard delete file
router.delete('/:id/hard', hardDeleteFile);

// GET /files/:id/download - Download file
router.get('/:id/download', downloadFile);

export default router;
