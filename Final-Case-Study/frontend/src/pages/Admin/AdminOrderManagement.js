import React, { useState, useEffect } from 'react';
import { getAdminOrders } from '../../services/api';
import { Link } from 'react-router-dom';
import { FaEye } from 'react-icons/fa'; 
// In AdminOrderManagement.js
import '../../pagesstyles/AdminOrderManagement.css';

// Set standard items per page to match the backend controller's pagination
const ITEMS_PER_PAGE = 15; 

function AdminOrderManagement() {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    
    // --- FETCH LOGIC ---
    const fetchOrders = async (page = 1) => {
        setIsLoading(true);
        try {
            // Call the API function to fetch paginated orders
            const responseData = await getAdminOrders(page);
            
            // Laravel Paginator structure is nested under 'orders' key
            const paginator = responseData.orders;
            
            setOrders(paginator.data || []);
            setTotalPages(paginator.last_page);
            setCurrentPage(paginator.current_page);
            setError(null);

        } catch (err) {
            console.error("Order Fetch Error:", err);
            // This usually means 401 Unauthorized or 500 server crash
            setError("Failed to load orders. Please check your admin token and API connection.");
        } finally {
            setIsLoading(false);
        }
    };

    // Effect: Re-fetch orders whenever the currentPage changes
    useEffect(() => {
        fetchOrders(currentPage);
    }, [currentPage]);
    
    // --- HELPERS ---
    
    const getStatusClass = (status) => {
        switch (status) {
            case 'Completed':
                return 'status-completed';
            case 'Processing':
                return 'status-processing';
            case 'Cancelled':
                return 'status-cancelled';
            case 'Pending':
                return 'status-pending';
            default:
                return 'status-default';
        }
    };

    // --- RENDER LOGIC ---

    if (error) return <div className="admin-error-message">🚨 {error}</div>;

    return (
        <div className="admin-page-container">
            <h2 className="page-header">📝 Order Management</h2>

            <div className="admin-card order-table-card">
                {isLoading && orders.length === 0 ? (
                    <div className="admin-loading">Loading Orders...</div>
                ) : (
                    <>
                        <table className="order-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order.id} className="order-row">
                                        <td>{order.id}</td>
                                        <td>{order.user ? order.user.name : 'Guest User'}</td>
                                        <td>₱{parseFloat(order.total_amount).toFixed(2)}</td>
                                        <td>
                                            <span className={`status-badge ${getStatusClass(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                        <td>
                                            {/* Link to a future detail page */}
                                            <Link to={`/admin/orders/${order.id}`} className="detail-btn">
                                                <FaEye /> View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination Controls */}
                        <div className="pagination-controls">
                            <button 
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1 || isLoading}
                            >
                                Previous
                            </button>
                            <span className="page-info">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button 
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages || isLoading}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
            
            {orders.length === 0 && !isLoading && !error && <p className="no-orders-message">No orders found.</p>}
        </div>
    );
}

export default AdminOrderManagement;