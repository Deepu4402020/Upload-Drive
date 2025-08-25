import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react'
import axios from 'axios';
import { Upload, File, X } from 'lucide-react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const FileUpload = ({ onUploadSuccess }) => {
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    // Handle file selection
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    // Handle drag and drop
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    // Handle upload
    const handleUpload = async () => {
        if (!file) {
            alert("Please select a file first!");
            return;
        }

        const access_token = localStorage.getItem("access_token");
        if (!access_token) {
            alert("Not authenticated. Please login.");
            navigate("/login")
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            const res = await axios.post(`${BACKEND_URL}/files/upload`, formData, {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    "Content-Type": "multipart/form-data"
                },
            });

            const data = await res.data;
            alert(`File uploaded successfully: ${data.fileName || file.name}`);
            setFile(null);
            if (onUploadSuccess) onUploadSuccess();

        } catch (err) {
            console.error("Upload error:", err.response?.data || err.message);
            alert("Upload failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Remove selected file
    const removeFile = () => {
        setFile(null);
    };

    return (
        <div className="w-full">
            {/* Drag and Drop Area */}
            <div
                className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 ${
                    dragActive 
                        ? 'border-accent-primary bg-accent-primary/5' 
                        : 'border-border-color hover:border-accent-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    accept="*/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="file-upload"
                />
                
                <div className="space-y-4">
                    <div className="w-12 h-12 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <Upload className="w-6 h-6 text-accent-primary" />
                    </div>
                    
                    <div>
                        <p className="text-text-primary font-medium mb-1">
                            Drop your file here, or <span className="text-accent-primary">browse</span>
                        </p>
                        <p className="text-text-muted text-sm">
                            Supports all file types up to 100MB
                        </p>
                    </div>
                </div>
            </div>

            {/* Selected File Display */}
            {file && (
                <div className="mt-4 p-4 bg-bg-card rounded-xl border border-border-color">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-accent-primary/10 rounded-lg flex items-center justify-center">
                                <File className="w-5 h-5 text-accent-primary" />
                            </div>
                            <div>
                                <p className="text-text-primary font-medium truncate">{file.name}</p>
                                <p className="text-text-muted text-sm">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <button
                                onClick={removeFile}
                                className="p-2 hover:bg-accent-danger/10 rounded-lg transition-colors"
                                title="Remove file"
                            >
                                <X className="w-4 h-4 text-accent-danger" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Upload Button */}
            {file && (
                <button
                    onClick={handleUpload}
                    disabled={loading}
                    className="w-full mt-4 btn-primary flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <div className="spinner"></div>
                            Uploading...
                        </>
                    ) : (
                        <>
                            <Upload className="w-4 h-4" />
                            Upload File
                        </>
                    )}
                </button>
            )}
        </div>
    )
}

export default FileUpload;