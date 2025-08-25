import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs-extra';
import db from '../config/database.js';

const UPLOAD_PATH = process.env.UPLOAD_PATH || './uploads';

// Ensure upload directory exists
fs.ensureDirSync(UPLOAD_PATH);

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { originalname, mimetype, size, buffer } = req.file;
    const { folder_id } = req.body;
    const owner = req.user.id;

    const fileId = uuidv4();
    const safeName = originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileName = `${fileId}_${safeName}`;
    const userDir = path.join(UPLOAD_PATH, `user-${owner}`);
    const filePath = path.join(userDir, fileName);

    // Ensure user directory exists
    await fs.ensureDir(userDir);

    // Write file to disk
    await fs.writeFile(filePath, buffer);

    const now = new Date().toISOString();

    // Save file info to database
    await db.run(
      'INSERT INTO files (id, name, owner, folder_id, file_path, size, mime, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [fileId, originalname, owner, folder_id || null, filePath, size, mimetype, now, now]
    );

    const file = await db.get('SELECT * FROM files WHERE id = ?', [fileId]);
    res.status(201).json({ file });
  } catch (error) {
    console.error('Upload file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const renameFile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const owner = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'File name is required' });
    }

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    const now = new Date().toISOString();
    await db.run(
      'UPDATE files SET name = ?, updated_at = ? WHERE id = ?',
      [name, now, id]
    );

    const updatedFile = await db.get('SELECT * FROM files WHERE id = ?', [id]);
    res.json({ file: updatedFile });
  } catch (error) {
    console.error('Rename file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const moveFile = async (req, res) => {
  try {
    const { id } = req.params;
    const { folder_id } = req.body;
    const owner = req.user.id;

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    const now = new Date().toISOString();
    await db.run(
      'UPDATE files SET folder_id = ?, updated_at = ? WHERE id = ?',
      [folder_id || null, now, id]
    );

    const updatedFile = await db.get('SELECT * FROM files WHERE id = ?', [id]);
    res.json({ file: updatedFile });
  } catch (error) {
    console.error('Move file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    const now = new Date().toISOString();
    
    // Soft delete file
    await db.run(
      'UPDATE files SET is_deleted = TRUE, deleted_at = ?, updated_at = ? WHERE id = ?',
      [now, now, id]
    );

    const deletedFile = await db.get('SELECT * FROM files WHERE id = ?', [id]);
    res.json({ file: deletedFile });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const downloadFile = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Check if file exists on disk
    if (!await fs.pathExists(file.file_path)) {
      return res.status(404).json({ error: 'File not found on disk' });
    }

    // Set headers for file download
    res.setHeader('Content-Type', file.mime);
    res.setHeader('Content-Disposition', `attachment; filename="${file.name}"`);
    
    // Stream the file
    const fileStream = fs.createReadStream(file.file_path);
    fileStream.pipe(res);
  } catch (error) {
    console.error('Download file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFiles = async (req, res) => {
  try {
    const { id } = req.params;
    const { includeDeleted } = req.query;
    const owner = req.user.id;

    let query = 'SELECT * FROM files WHERE owner = ?';
    const params = [owner];

    if (id === 'root') {
      query += ' AND folder_id IS NULL';
    } else {
      query += ' AND folder_id = ?';
      params.push(id);
    }

    if (includeDeleted !== 'true') {
      query += ' AND is_deleted = FALSE';
    }

    query += ' ORDER BY created_at DESC';

    const files = await db.all(query, params);
    res.json({ files });
  } catch (error) {
    console.error('Get files error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const hardDeleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Delete file from disk
    try {
      await fs.remove(file.file_path);
    } catch (error) {
      console.warn('Could not delete file from disk:', error.message);
    }

    // Delete from database
    await db.run('DELETE FROM files WHERE id = ?', [id]);

    res.json({ ok: true });
  } catch (error) {
    console.error('Hard delete file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
