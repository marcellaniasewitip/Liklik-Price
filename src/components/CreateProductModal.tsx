import React, { useState, useEffect } from 'react';
import { Product } from '../types/product'; 
import { api } from '../constants/api'; 

interface CreateProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData: Product | null; 
    fetchProducts: () => void; 
}

// --- Initial State for Forms ---
const initialFormState: Product = {
    product_id: 0,
    name: '',
    price: 0,
    description: '',
    image_url: '',
};

const CreateProductModal: React.FC<CreateProductModalProps> = ({ 
    isOpen, 
    onClose, 
    initialData, 
    fetchProducts 
}) => {
    
    const isEditing = !!initialData?.product_id; 
    
    // State for form data, initialized with initialData or empty state
    const [formData, setFormData] = useState<Product>(initialData || initialFormState);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null); 
    const [isLoading, setIsLoading] = useState(false); 

    useEffect(() => {
        if (isOpen) {
            setFormData(initialData || initialFormState);
            setSelectedFile(null);
            setStatusMessage(null);
            setIsLoading(false);
        }
    }, [isOpen, initialData]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'price' ? parseFloat(value) || 0 : value,
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setSelectedFile(e.target.files[0]);
            setStatusMessage(null);
        }
    };
    
    //  MODIFIED SUBMIT HANDLER TO USE API CLIENT 
    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatusMessage(null);
        setIsLoading(true);

        // 1. Check basic requirements
        if (!formData.name || formData.price <= 0 || !formData.description) {
            setStatusMessage('Error: Please fill out all required fields.');
            setIsLoading(false);
            return;
        }

        // Image required for new product if no file is selected. 
        if (!isEditing && !selectedFile) {
             setStatusMessage('Error: Image file is required for new product.');
             setIsLoading(false);
             return;
        }

        // 2. Handle image upload if a new file is selected
        let finalImageUrl = formData.image_url; 
        
        if (selectedFile) {
            setStatusMessage('Uploading image...');
            const uploadFormData = new FormData();
            uploadFormData.append('productImage', selectedFile);

            try {
                const uploadResult = await api.admin.uploadImage(uploadFormData);

                if (uploadResult.status === 'success') {
                    finalImageUrl = uploadResult.image_path; 
                } else {
                    setStatusMessage(`Image Upload failed: ${uploadResult.message}`);
                    setIsLoading(false);
                    return; 
                }
            } catch (err: any) {
                setStatusMessage(`Network error during image upload: ${err.message || 'Check server connection.'}`);
                console.error('Upload error:', err);
                setIsLoading(false);
                return;
            }
        }
        
        // 3. Submit Product Data using the centralized API client
        const dataToSend = { 
            ...formData, 
            image_url: finalImageUrl,
            price: parseFloat(String(formData.price)) 
        };

        setStatusMessage(isEditing ? 'Submitting updates...' : 'Creating product...');

        try {
            let productResult;
            
            if (isEditing) {
                productResult = await api.products.update(dataToSend);
            } else {
                productResult = await api.products.create(dataToSend);
            }

            if (productResult.status === 'success') {
                setStatusMessage(`Product ${isEditing ? 'updated' : 'created'} successfully!`);
                fetchProducts(); 
                setTimeout(() => {
                    onClose(); 
                    setFormData(initialFormState);
                    setSelectedFile(null);
                }, 1000); 

            } else {
                setStatusMessage(`Operation failed: ${productResult.message}`);
            }
        } catch (err: any) {
            setStatusMessage(`Error during product submission: ${err.message || 'Network error'}`);
            console.error('Submission error:', err);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content admin-modal">
                <header className="modal-header">
                    <h2>{isEditing ? `📝 Edit Product ID: ${formData.product_id}` : '➕ Create New Product'}</h2>
                    <button onClick={onClose} className="close-button" aria-label="Close Modal">&times;</button>
                </header>

                <div className="modal-body">
                    {statusMessage && (
                        <div className={`status-message ${statusMessage.includes('failed') || statusMessage.includes('Error') ? 'error' : 'success'}`}>
                            {statusMessage}
                        </div>
                    )}
                
                    <form onSubmit={handleFormSubmit} className="product-form"> 
                        <div className="form-grid">
                            <div className="form-group">
                                <label htmlFor="name">Name:</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required disabled={isLoading} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="price">Price (K):</label>
                                <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} min="0.01" step="0.01" required disabled={isLoading} />
                            </div>
                            
                            {/* File upload section */}
                            <div className="form-group full-width file-upload-group">
                                <label htmlFor="image-file">Image File:</label>
                                <input 
                                    type="file" 
                                    id="image-file" 
                                    name="imageFile" 
                                    onChange={handleFileChange} 
                                    accept="image/png, image/jpeg, image/webp"
                                    required={!isEditing && !formData.image_url}
                                    disabled={isLoading}
                                />
                                <p className="image-status-text">
                                    {isEditing && formData.image_url 
                                        ? `Current image: ${formData.image_url.split('/').pop()} (Select new file to replace)`
                                        : (selectedFile ? `Selected: ${selectedFile.name}` : 'No file selected.')}
                                </p>
                                {isEditing && formData.image_url && !selectedFile && (
                                    <img src={formData.image_url} alt="Current Product" className="current-thumb" />
                                )}
                            </div>
                            
                            <div className="form-group full-width">
                                <label htmlFor="description">Description:</label>
                                <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} required disabled={isLoading} />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className={`primary-cta ${isEditing ? 'update-button' : ''}`} disabled={isLoading}>
                                {isLoading ? 'Processing...' : (isEditing ? '💾 Save Changes' : '📦 Create Product')}
                            </button>
                            <button type="button" onClick={onClose} className="secondary-cta cancel-button" disabled={isLoading}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateProductModal;