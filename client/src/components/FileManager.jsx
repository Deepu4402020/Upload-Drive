import React, { useEffect, useState } from "react";
import axios from "axios";
import { List, Grid, Trash2, Edit, Download, Folder, File, MoreVertical } from "lucide-react";

import { useNavigate } from "react-router-dom";
import FileUpload from "./FileUpload";
import Sidebar from "./Sidebar.jsx";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const FileManager = () => {

  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [view, setView] = useState("grid");
  const [loading, setLoading] = useState(true);

  // Fetch files
  const fetchFiles = async () => {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) {
      alert("Not authenticated. Please login.");
      navigate("/login")
      return;
    }
    const owner_id = localStorage.getItem("owner_id");
    try {
      setLoading(true);
      const res = await axios.get(`${BACKEND_URL}/files/getFiles/${owner_id}`, {
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "multipart/form-data"
        },
      });
      setFiles(res.data);
    } catch (error) {
      console.error("Error fetching files:", error);
      alert("Error loading files. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // Delete file
  const deleteFile = async (id) => {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) {
      alert("Not authenticated. Please login.");
      navigate("/login")
      return;
    }

    if (!confirm("Are you sure you want to delete this file?")) return;

    try {
      await axios.delete(`${BACKEND_URL}/files/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "multipart/form-data"
        },
      });
      fetchFiles();
    } catch (error) {
      console.error(error.message)
      alert("Please Login");
      navigate('/login')
    }
  };

  // Rename file
  const renameFile = async (id) => {
    const newName = prompt("Enter new name:");
    if (!newName) return;
    const access_token = localStorage.getItem("access_token");
    if (!access_token) {
      alert("Not authenticated. Please login.");
      navigate("/login")
      return;
    }
    try {
      await axios.put(`${BACKEND_URL}/files/rename/${id}`, { newName }, {
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json"
        },
      });
      fetchFiles();
    } catch (error) {
      console.error("Error renaming file:", error);
      alert("Error renaming file. Please try again.");
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get file icon based on mime type
  const getFileIcon = (mimeType) => {
    if (mimeType.startsWith('image/')) return '🖼️';
    if (mimeType.startsWith('video/')) return '🎥';
    if (mimeType.startsWith('audio/')) return '🎵';
    if (mimeType.includes('pdf')) return '📄';
    if (mimeType.includes('word') || mimeType.includes('document')) return '📝';
    if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊';
    if (mimeType.includes('zip') || mimeType.includes('rar')) return '📦';
    return '📄';
  };

  return (
    <div className="flex h-screen bg-bg-primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">My Files</h1>
              <p className="text-text-secondary">{files.length} files</p>
            </div>

            <div className="flex items-center gap-4">
              <FileUpload onUploadSuccess={fetchFiles} />
              
              {/* View Toggle */}
              <div className="flex bg-bg-card rounded-xl p-1 border border-border-color">
                <button
                  onClick={() => setView("grid")}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    view === "grid" 
                      ? "bg-accent-primary text-white" 
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    view === "list" 
                      ? "bg-accent-primary text-white" 
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-auto">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="spinner"></div>
                <span className="ml-3 text-text-secondary">Loading files...</span>
              </div>
            ) : files.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-24 h-24 bg-bg-card rounded-full flex items-center justify-center mb-6">
                  <Folder className="w-12 h-12 text-text-muted" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">No files yet</h3>
                <p className="text-text-secondary mb-6">Upload your first file to get started</p>
                <FileUpload onUploadSuccess={fetchFiles} />
              </div>
            ) : (
              <div className={
                view === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-3"
              }>
                {files.map((file) => (
                  <div
                    key={file.id}
                    className={`card hover-lift group ${
                      view === "list" ? "flex items-center justify-between" : ""
                    }`}
                  >
                    {view === "grid" ? (
                      <>
                        {/* Grid View */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-bg-hover rounded-lg flex items-center justify-center">
                            <span className="text-2xl">{getFileIcon(file.mime_type)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-text-primary truncate">{file.name}</h3>
                            <p className="text-sm text-text-muted">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-text-muted bg-bg-hover px-2 py-1 rounded">
                            {file.mime_type}
                          </span>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => window.open(`${BACKEND_URL}${file.filePath}`, '_blank')}
                              className="p-2 hover:bg-accent-primary/10 rounded-lg transition-colors"
                              title="Download"
                            >
                              <Download size={16} className="text-accent-primary" />
                            </button>
                            <button
                              onClick={() => renameFile(file.id)}
                              className="p-2 hover:bg-accent-secondary/10 rounded-lg transition-colors"
                              title="Rename"
                            >
                              <Edit size={16} className="text-accent-secondary" />
                            </button>
                            <button
                              onClick={() => deleteFile(file.id)}
                              className="p-2 hover:bg-accent-danger/10 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} className="text-accent-danger" />
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* List View */}
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-10 h-10 bg-bg-hover rounded-lg flex items-center justify-center">
                            <span className="text-lg">{getFileIcon(file.mime_type)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-text-primary truncate">{file.name}</h3>
                            <p className="text-sm text-text-muted">{formatFileSize(file.size)}</p>
                          </div>
                          <span className="text-xs text-text-muted bg-bg-hover px-2 py-1 rounded">
                            {file.mime_type}
                          </span>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => window.open(`${BACKEND_URL}${file.filePath}`, '_blank')}
                            className="p-2 hover:bg-accent-primary/10 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download size={16} className="text-accent-primary" />
                          </button>
                          <button
                            onClick={() => renameFile(file.id)}
                            className="p-2 hover:bg-accent-secondary/10 rounded-lg transition-colors"
                            title="Rename"
                          >
                            <Edit size={16} className="text-accent-secondary" />
                          </button>
                          <button
                            onClick={() => deleteFile(file.id)}
                            className="p-2 hover:bg-accent-danger/10 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} className="text-accent-danger" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileManager;