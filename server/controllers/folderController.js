import { v4 as uuidv4 } from 'uuid';
import db from '../config/database.js';

export const createFolder = async (req, res) => {
  try {
    const { name, parent_id } = req.body;
    const owner = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'Folder name is required' });
    }

    const folderId = uuidv4();
    const now = new Date().toISOString();

    await db.run(
      'INSERT INTO folders (id, name, parent_id, owner, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      [folderId, name, parent_id || null, owner, now, now]
    );

    const folder = await db.get('SELECT * FROM folders WHERE id = ?', [folderId]);
    res.status(201).json({ folder });
  } catch (error) {
    console.error('Create folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const renameFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const owner = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'Folder name is required' });
    }

    // Check if folder exists and user owns it
    const folder = await db.get('SELECT * FROM folders WHERE id = ? AND owner = ?', [id, owner]);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const now = new Date().toISOString();
    await db.run(
      'UPDATE folders SET name = ?, updated_at = ? WHERE id = ?',
      [name, now, id]
    );

    const updatedFolder = await db.get('SELECT * FROM folders WHERE id = ?', [id]);
    res.json({ folder: updatedFolder });
  } catch (error) {
    console.error('Rename folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const moveFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const { parent_id } = req.body;
    const owner = req.user.id;

    // Check if folder exists and user owns it
    const folder = await db.get('SELECT * FROM folders WHERE id = ? AND owner = ?', [id, owner]);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const now = new Date().toISOString();
    await db.run(
      'UPDATE folders SET parent_id = ?, updated_at = ? WHERE id = ?',
      [parent_id || null, now, id]
    );

    const updatedFolder = await db.get('SELECT * FROM folders WHERE id = ?', [id]);
    res.json({ folder: updatedFolder });
  } catch (error) {
    console.error('Move folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if folder exists and user owns it
    const folder = await db.get('SELECT * FROM folders WHERE id = ? AND owner = ?', [id, owner]);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const now = new Date().toISOString();
    
    // Soft delete folder
    await db.run(
      'UPDATE folders SET is_deleted = TRUE, deleted_at = ?, updated_at = ? WHERE id = ?',
      [now, now, id]
    );

    // Soft delete all files in the folder
    await db.run(
      'UPDATE files SET is_deleted = TRUE, deleted_at = ? WHERE folder_id = ?',
      [now, id]
    );

    const deletedFolder = await db.get('SELECT * FROM folders WHERE id = ?', [id]);
    res.json({ folder: deletedFolder });
  } catch (error) {
    console.error('Delete folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFolders = async (req, res) => {
  try {
    const { parent_id, includeDeleted } = req.query;
    const owner = req.user.id;

    let query = 'SELECT * FROM folders WHERE owner = ?';
    const params = [owner];

    if (parent_id) {
      query += ' AND parent_id = ?';
      params.push(parent_id);
    } else {
      query += ' AND parent_id IS NULL';
    }

    if (includeDeleted !== 'true') {
      query += ' AND is_deleted = FALSE';
    }

    query += ' ORDER BY created_at DESC';

    const folders = await db.all(query, params);
    res.json({ folders });
  } catch (error) {
    console.error('Get folders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const hardDeleteFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if folder exists and user owns it
    const folder = await db.get('SELECT * FROM folders WHERE id = ? AND owner = ?', [id, owner]);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    // Get all files in the folder to delete them from storage
    const files = await db.all('SELECT * FROM files WHERE folder_id = ?', [id]);
    
    // Delete files from storage (this would need to be implemented based on your storage solution)
    // For now, we'll just delete from database
    
    // Delete all files in the folder
    await db.run('DELETE FROM files WHERE folder_id = ?', [id]);
    
    // Delete the folder
    await db.run('DELETE FROM folders WHERE id = ?', [id]);

    res.json({ ok: true });
  } catch (error) {
    console.error('Hard delete folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
