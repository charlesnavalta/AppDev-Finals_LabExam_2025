import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { logout } from '../../services/api'; 

/**
 * AdminLayout Component
 * Defines the master structural wrapper for the administrative section.
 */
function AdminLayout() {
    const { user } = useAuth(); 
    const navigate = useNavigate();
    const location = useLocation();

    /**
     * Session Termination Handler
     */
    const handleLogout = async (e) => {
        e.preventDefault();
        try {
            await logout(); 
            localStorage.removeItem('user_token');
            navigate('/login');
        } catch (error) {
            console.error("Logout failed:", error);
            localStorage.removeItem('user_token');
            navigate('/login'); 
        }
    };
    
    /**
     * Navigation Configuration
     * 💡 UPDATED: Added links for Users, Orders, and Inventory.
     */
    const navItems = [
        { name: "Dashboard", path: "/admin/dashboard" },
        { name: "Products", path: "/admin/products" },
        { name: "Categories", path: "/admin/categories" },
        { name: "Users", path: "/admin/users" },         // 💡 NEW
        { name: "Orders", path: "/admin/orders" },       // 💡 NEW
        // You can use a dedicated inventory link, or rely on the dashboard card
        // { name: "Inventory", path: "/admin/inventory" }, 
    ];

    return (
        <div className="admin-app">
            
            <header className="admin-header admin-navbar-container pink-banner-bg"> 
                
                <h1 className="brand admin-brand">
                    Crafty Corner - Admin
                </h1>

                <nav className="admin-nav">
                    {navItems.map((item) => (
                        <Link
                            key={item.path} 
                            to={item.path} 
                            // Use location.pathname to check for the active link
                            className={`nav-link nav-button ${
                                location.pathname.startsWith(item.path) ? "active" : ""
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <button 
                        onClick={handleLogout} 
                        className="nav-link nav-button logout-styled"
                    >
                        Logout
                    </button>
                </nav>
            </header>
            
            <main className="admin-content-wrapper">
                <Outlet /> 
            </main>
            
            <footer className="admin-footer">
                <p> Logged in as: {user ? user.email : 'Loading...'} | Role: Admin</p>
            </footer>
        </div>
    );
}

export default AdminLayout;