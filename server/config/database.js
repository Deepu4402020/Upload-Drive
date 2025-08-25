import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Database {
  constructor() {
    this.db = null;
    this.dbPath = process.env.DB_PATH || path.join(__dirname, '../database.sqlite');
  }

  async init() {
    try {
      this.db = new sqlite3.Database(this.dbPath);
      
      // Create promise-based wrapper methods
      this.get = (sql, params = []) => {
        return new Promise((resolve, reject) => {
          this.db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
          });
        });
      };
      
      this.all = (sql, params = []) => {
        return new Promise((resolve, reject) => {
          this.db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
          });
        });
      };
      
      this.run = (sql, params = []) => {
        return new Promise((resolve, reject) => {
          this.db.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
          });
        });
      };
      
      this.exec = (sql) => {
        return new Promise((resolve, reject) => {
          this.db.exec(sql, (err) => {
            if (err) reject(err);
            else resolve();
          });
        });
      };

      await this.createTables();
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization error:', error);
      throw error;
    }
  }

  async createTables() {
    // Users table
    await this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Folders table
    await this.db.exec(`
      CREATE TABLE IF NOT EXISTS folders (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        parent_id TEXT,
        owner TEXT NOT NULL,
        is_deleted BOOLEAN DEFAULT FALSE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME,
        FOREIGN KEY (owner) REFERENCES users (id),
        FOREIGN KEY (parent_id) REFERENCES folders (id)
      )
    `);

    // Files table
    await this.db.exec(`
      CREATE TABLE IF NOT EXISTS files (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        owner TEXT NOT NULL,
        folder_id TEXT,
        file_path TEXT NOT NULL,
        size INTEGER NOT NULL,
        mime TEXT NOT NULL,
        is_deleted BOOLEAN DEFAULT FALSE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME,
        FOREIGN KEY (owner) REFERENCES users (id),
        FOREIGN KEY (folder_id) REFERENCES folders (id)
      )
    `);

    // Create indexes for better performance
    await this.db.exec('CREATE INDEX IF NOT EXISTS idx_folders_owner ON folders(owner)');
    await this.db.exec('CREATE INDEX IF NOT EXISTS idx_folders_parent ON folders(parent_id)');
    await this.db.exec('CREATE INDEX IF NOT EXISTS idx_files_owner ON files(owner)');
    await this.db.exec('CREATE INDEX IF NOT EXISTS idx_files_folder ON files(folder_id)');
  }

  async close() {
    if (this.db) {
      await this.db.close();
    }
  }
}

export default new Database();
