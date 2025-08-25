import { useNavigate } from "react-router-dom";
import { PlusCircle, Folder, Trash2, LogOut, Home, Settings } from "lucide-react";
import FileUpload from "./FileUpload";
import { useState, useRef, useEffect } from "react";

export default function Sidebar() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("access_token");
        navigate("/login")
    }
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="h-screen p-4">
            <aside className="h-9/10 w-64 glass rounded-2xl p-6 mt-6 flex flex-col gap-6 shadow-heavy">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-accent rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <h1
                        onClick={() => navigate("/")}
                        className="text-2xl font-bold text-gradient cursor-pointer"
                    >
                        GD Drive
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-2 flex-1">
                    {/* Home */}
                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary font-medium transition-all duration-200 group"
                    >
                        <Home className="text-accent-primary group-hover:scale-110 transition-transform" size={20} />
                        Home
                    </button>

                    {/* New Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setOpen((prev) => !prev)}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary font-medium transition-all duration-200 group w-full"
                        >
                            <PlusCircle className="text-accent-secondary group-hover:scale-110 transition-transform" size={20} />
                            New
                            <svg className={`ml-auto w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {open && (
                            <div className="absolute left-0 mt-2 w-72 rounded-xl shadow-heavy glass border border-border-color z-20 p-4 slide-in">
                                <div className="mb-3">
                                    <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-2">Upload Files</h3>
                                    <FileUpload />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* My Drive */}
                    <button
                        onClick={() => navigate("/fileManager")}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary font-medium transition-all duration-200 group"
                    >
                        <Folder className="text-accent-secondary group-hover:scale-110 transition-transform" size={20} />
                        My Drive
                    </button>

                    {/* Trash */}
                    <button
                        onClick={() => navigate("/trash")}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary font-medium transition-all duration-200 group"
                    >
                        <Trash2 className="text-accent-danger group-hover:scale-110 transition-transform" size={20} />
                        Trash
                    </button>

                    {/* Settings */}
                    <button
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-text-primary font-medium transition-all duration-200 group"
                    >
                        <Settings className="text-text-muted group-hover:scale-110 transition-transform" size={20} />
                        Settings
                    </button>
                </nav>

                {/* User Section */}
                <div className="border-t border-border-color pt-4">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-hover transition-all duration-200 group">
                        <div className="w-8 h-8 bg-gradient-accent rounded-full flex items-center justify-center">
                            <span className="text-sm font-semibold text-white">
                                {localStorage.getItem("user_email")?.charAt(0).toUpperCase() || "U"}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">
                                {localStorage.getItem("user_email") || "User"}
                            </p>
                            <p className="text-xs text-text-muted">Online</p>
                        </div>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-accent-danger/10 text-text-secondary hover:text-accent-danger font-medium transition-all duration-200 group w-full mt-2"
                    >
                        <LogOut className="text-accent-danger group-hover:scale-110 transition-transform" size={20} />
                        Logout
                    </button>
                </div>
            </aside>
        </div>
    );
}