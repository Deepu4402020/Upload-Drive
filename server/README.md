# Google Drive Clone - Express Backend

A modern Express.js backend for the Google Drive clone application, featuring user authentication, file management, and folder organization.

## 🚀 Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **File Management**: Upload, download, rename, move, and delete files
- **Folder Management**: Create, rename, move, and delete folders
- **Trash System**: Soft delete with restore functionality
- **SQLite Database**: Lightweight, file-based database
- **File Storage**: Local file system storage with organized user directories
- **RESTful API**: Clean, organized API endpoints

## 📁 Project Structure

```
server/
├── config/
│   └── database.js          # Database configuration and initialization
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── fileController.js    # File management logic
│   ├── folderController.js  # Folder management logic
│   └── trashController.js   # Trash management logic
├── middleware/
│   └── auth.js             # JWT authentication middleware
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── files.js            # File routes
│   ├── folders.js          # Folder routes
│   └── trash.js            # Trash routes
├── utils/
│   └── auth.js             # Authentication utilities
├── uploads/                # File upload directory
├── index.js               # Main server file
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env` file in the server directory:
   ```env
   PORT=4000
   NODE_ENV=development
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   MAX_FILE_SIZE=100000000
   UPLOAD_PATH=./uploads
   DB_PATH=./database.sqlite
   FRONTEND_URL=http://localhost:5173
   ```

3. **Start the server**:
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot` - Request password reset

### Folders
- `GET /folders` - List folders
- `POST /folders` - Create folder
- `PATCH /folders/:id` - Rename folder
- `PATCH /folders/:id/move` - Move folder
- `DELETE /folders/:id` - Soft delete folder
- `DELETE /folders/:id/hard` - Hard delete folder

### Files
- `GET /folders/:id/files` - List files in folder
- `POST /files/upload` - Upload file
- `PATCH /files/:id` - Rename file
- `PATCH /files/:id/move` - Move file
- `DELETE /files/:id` - Soft delete file
- `DELETE /files/:id/hard` - Hard delete file
- `GET /files/:id/download` - Download file

### Trash
- `GET /trash` - Get trash items
- `POST /restore/file/:id` - Restore file from trash
- `POST /restore/folder/:id` - Restore folder from trash

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 💾 Database Schema

### Users Table
- `id` (TEXT, PRIMARY KEY)
- `email` (TEXT, UNIQUE)
- `password_hash` (TEXT)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### Folders Table
- `id` (TEXT, PRIMARY KEY)
- `name` (TEXT)
- `parent_id` (TEXT, FOREIGN KEY)
- `owner` (TEXT, FOREIGN KEY)
- `is_deleted` (BOOLEAN)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)
- `deleted_at` (DATETIME)

### Files Table
- `id` (TEXT, PRIMARY KEY)
- `name` (TEXT)
- `owner` (TEXT, FOREIGN KEY)
- `folder_id` (TEXT, FOREIGN KEY)
- `file_path` (TEXT)
- `size` (INTEGER)
- `mime` (TEXT)
- `is_deleted` (BOOLEAN)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)
- `deleted_at` (DATETIME)

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 4000)
- `NODE_ENV`: Environment mode (development/production)
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: JWT token expiration time
- `MAX_FILE_SIZE`: Maximum file upload size in bytes
- `UPLOAD_PATH`: Directory for file uploads
- `DB_PATH`: SQLite database file path
- `FRONTEND_URL`: Frontend URL for CORS

## 🚀 Deployment

1. **Set production environment variables**
2. **Install dependencies**: `npm install --production`
3. **Start the server**: `npm start`

## 🔍 Error Handling

The server includes comprehensive error handling:
- Input validation
- Authentication errors
- File system errors
- Database errors
- Graceful shutdown

## 📝 Logging

The server logs important events:
- Server startup
- Database initialization
- File operations
- Authentication events
- Errors and warnings

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- File size limits
- Secure file naming
- User isolation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request


