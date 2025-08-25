import db from '../config/database.js';

export const getTrash = async (req, res) => {
  try {
    const owner = req.user.id;

    const files = await db.all(
      'SELECT * FROM files WHERE owner = ? AND is_deleted = TRUE ORDER BY deleted_at DESC',
      [owner]
    );

    const folders = await db.all(
      'SELECT * FROM folders WHERE owner = ? AND is_deleted = TRUE ORDER BY deleted_at DESC',
      [owner]
    );

    res.json({ files, folders });
  } catch (error) {
    console.error('Get trash error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const restoreFile = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if file exists and user owns it
    const file = await db.get('SELECT * FROM files WHERE id = ? AND owner = ?', [id, owner]);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    const now = new Date().toISOString();
    await db.run(
      'UPDATE files SET is_deleted = FALSE, deleted_at = NULL, updated_at = ? WHERE id = ?',
      [now, id]
    );

    const restoredFile = await db.get('SELECT * FROM files WHERE id = ?', [id]);
    res.json({ file: restoredFile });
  } catch (error) {
    console.error('Restore file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const restoreFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const owner = req.user.id;

    // Check if folder exists and user owns it
    const folder = await db.get('SELECT * FROM folders WHERE id = ? AND owner = ?', [id, owner]);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    const now = new Date().toISOString();
    
    // Restore folder
    await db.run(
      'UPDATE folders SET is_deleted = FALSE, deleted_at = NULL, updated_at = ? WHERE id = ?',
      [now, id]
    );

    // Restore all files in the folder
    await db.run(
      'UPDATE files SET is_deleted = FALSE, deleted_at = NULL WHERE folder_id = ?',
      [id]
    );

    const restoredFolder = await db.get('SELECT * FROM folders WHERE id = ?', [id]);
    res.json({ folder: restoredFolder });
  } catch (error) {
    console.error('Restore folder error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
