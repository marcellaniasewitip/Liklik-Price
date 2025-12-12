import React, { useState, useEffect } from 'react';
import { Product } from '../types/product'; 
import { useAdminProducts } from '../hooks/useAdminProducts'; 
import { useNavigate, Link } from 'react-router-dom';
import CreateProductModal from '../components/CreateProductModal';
import LogoutModal from '../components/LogoutModal';
import DeleteProductModal from '../components/DeleteProductModal'; 
import FeedbackModal from '../components/FeedbackModal'; 
import { api } from '../constants/api'; 


// --- Initial State for Forms ---
const initialFormState: Product = {
    product_id: 0,
    name: '',
    price: 0,
    description: '',
    image_url: '', 
};

const AdminHeaderBar: React.FC<{ 
    onOpenLogout: () => void; 
    navigate: ReturnType<typeof useNavigate>; 
}> = ({ onOpenLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const userName = localStorage.getItem('userName') || 'Admin';

    return (
        <header className="admin-page-header">
            <h1 className="admin-title">⚙️ Product Admin Panel</h1>
            
            <div className="user-menu-container">
                <button 
                    className="user-icon-button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-expanded={isMenuOpen}
                    aria-label="User Menu"
                >
                    👤 {userName} ▼
                </button>
                
                {isMenuOpen && (
                    <div className="user-dropdown-menu">
                        <Link to="/admin/settings" className="dropdown-item" onClick={() => setIsMenuOpen(false)}>
                            System Settings
                        </Link>
                        
                        <button 
                            onClick={() => {
                                setIsMenuOpen(false); 
                                onOpenLogout();      
                            }} 
                            className="dropdown-item logout-button"
                        >
                            Sign Out
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};


const AdminPage: React.FC = () => {
    const navigate = useNavigate(); 
    const { products, loading, error, fetchProducts } = useAdminProducts();
    
    // States for Modals
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false); 
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<{ id: number, name: string } | null>(null);

    const [productToEdit, setProductToEdit] = useState<Product | null>(null); 
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
    const [feedbackMessages, setFeedbackMessages] = useState<any[]>([]);
    const [feedbackLoading, setFeedbackLoading] = useState(false);

    useEffect(() => {
        const userRole = localStorage.getItem('userRole');
        if (!userRole || userRole.toLowerCase() !== 'admin') {
            console.warn('Access Denied. Redirecting to login.');
            localStorage.removeItem('userToken');
            localStorage.removeItem('userName');
            localStorage.removeItem('userRole');
            navigate('/login'); 
        }
    }, [navigate]);

       const handleConfirmLogout = () => {
        setIsLogoutModalOpen(false);
        localStorage.removeItem('userToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userRole');
        navigate('/login');
    };

    const handleOpenCreate = () => {
        setProductToEdit(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (product: Product) => {
        setProductToEdit(product);
        setIsModalOpen(true);
        window.scrollTo(0, 0); 
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setProductToEdit(null); 
        setStatusMessage(null); 
    };
    
    // --- Delete Handlers (REFACTORED) ---
    const handleDeleteClick = (product_id: number, name: string) => {
        setProductToDelete({ id: product_id, name: name });
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!productToDelete) return; 

        const product_id = productToDelete.id;
        setIsDeleteModalOpen(false); 
        setProductToDelete(null); 
        
        setStatusMessage(`Deleting product ID ${product_id}...`);
        try {
            const result = await api.admin.deleteProduct(product_id);

            if (result.status === 'success') {
                setStatusMessage(`Product ID ${product_id} deleted successfully.`);
                fetchProducts();
            } else {
                setStatusMessage(`Deletion failed: ${result.message}`);
            }
        } catch (err: any) {
            setStatusMessage(`Deletion failed: ${err.message || 'Network error during deletion.'}`);
            console.error(err);
        }
    };
    
    const handleOpenFeedback = async () => {
        setIsFeedbackModalOpen(true);
        setFeedbackLoading(true);
        setFeedbackMessages([]); 
        setStatusMessage('Loading feedback messages...');

        try {
            const result = await api.admin.getFeedback();
            
            if (result.status === 'success') {
                setFeedbackMessages(result.data);
                setStatusMessage(`Loaded ${result.data.length} feedback messages.`);
            } else {
                setStatusMessage(`Failed to load feedback: ${result.message}`);
            }

        } catch (err: any) {
            setStatusMessage(`Failed to load feedback: ${err.message || 'Network error while fetching feedback.'}`);
            console.error(err);
        } finally {
            setFeedbackLoading(false);
        }
    };
    
    const handleCloseFeedback = () => {
        setIsFeedbackModalOpen(false);
        setStatusMessage(null);
    };

    const currentUserRole = localStorage.getItem('userRole');
    if (!currentUserRole || currentUserRole.toLowerCase() !== 'admin') {
        return <div className="status-message loading">Checking authorization...</div>;
    }
    if (loading) return <div className="status-message loading">Loading Admin Panel...</div>;
    
    return (
        <main className="admin-page page-content">
            
            <AdminHeaderBar 
                navigate={navigate} 
                onOpenLogout={() => setIsLogoutModalOpen(true)} 
            />
            
            {statusMessage && (
                <div className={`status-message ${statusMessage.includes('failed') || statusMessage.includes('error') ? 'error' : 'success'}`}>
                    {statusMessage}
                </div>
            )}
            
            {/* UPDATED ACTION BAR SECTION */}
            <section className="admin-action-bar" style={{ display: 'flex', gap: '10px' }}>
                
                {/* 1. Add New Product Button (Primary CTA) */}
                <button 
                    onClick={handleOpenCreate} 
                    className="primary-cta create-product-button"
                    style={{ flexGrow: 1 }}
                >
                     Add New Product
                </button>
                
                {/* 2. View Feedback Button (Secondary Action) */}
                <button 
                    onClick={handleOpenFeedback} 
                    className="primary-cta view-feedback-button"
                    disabled={feedbackLoading}
                    style={{ 
                        backgroundColor: '#007bff', 
                        color: 'white', 
                        flexGrow: 1, 
                    }}
                >
                     View Feedback {feedbackLoading ? '(Loading...)' : `(${feedbackMessages.length})`} 
                </button>
                
            </section>
            
            <hr/>
            
            <section className="admin-list-section">
                <h2> Current Product Catalog ({products.length})</h2>
                {error ? (
                    <div className="status-message error">Error: {error}</div>
                ) : (
                    <div className="responsive-table-container">
                        <table className="product-admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Image</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.product_id}>
                                        <td data-label="ID">{product.product_id}</td>
                                        <td data-label="Name">{product.name}</td>
                                        <td data-label="Price">K{parseFloat(product.price as unknown as string).toFixed(2)}</td>
                                        <td data-label="Image">
                                            <img src={product.image_url} alt={product.name} className="product-thumb" />
                                        </td>
                                        <td data-label="Actions" className="actions-cell">
                                            <button onClick={() => handleEditClick(product)} className="action-button edit-button">
                                                Edit
                                            </button>
                                            
                                            <button 
                                                onClick={() => handleDeleteClick(product.product_id, product.name)} 
                                                className="action-button delete-button"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
            
            {/* RENDER MODALS */}
            <CreateProductModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                initialData={productToEdit}
                fetchProducts={fetchProducts} 
            />

            <LogoutModal 
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleConfirmLogout}
            />
            
            {productToDelete && (
                <DeleteProductModal 
                    isOpen={isDeleteModalOpen}
                    productName={productToDelete.name}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDelete}
                />
            )}

            {/* RENDER FEEDBACK MODAL */}
            <FeedbackModal
                isOpen={isFeedbackModalOpen}
                onClose={handleCloseFeedback}
                messages={feedbackMessages}
                loading={feedbackLoading}
            />

        </main>
    );
};

export default AdminPage;