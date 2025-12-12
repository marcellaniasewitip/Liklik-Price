import React, { useState, useEffect } from 'react';
import { api } from '../constants/api'; 

// Assuming Product type is also defined globally or in a shared file (using the local interface here)
export interface Product {
    product_id: number;
    name: string;
    price: number;
    description: string;
    image_url: string;

}
import ProductCard from '../components/ProductCard'; 

const ProductsPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                const rawData = await api.products.list();
                
                if (rawData.status === 'error') {
                    throw new Error(`API Error: ${rawData.message}`);
                }
                
                const processedProducts: Product[] = rawData.data.map((p: any) => ({
                    product_id: p.product_id,
                    name: p.name,
                    description: p.description,
                    image_url: p.image_url,
                    price: parseFloat(p.price) 
                }));

                setProducts(processedProducts); 

            } catch (e: any) {
                setError(e.message || 'Failed to fetch data. Check API server and database connection.');
                console.error("Fetching error:", e);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="loading-message" style={{ textAlign: 'center', padding: '50px' }}>
                <p>Loading Products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-message" style={{ textAlign: 'center', padding: '50px', color: 'red', border: '1px solid red' }}>
                <h3>An Error Occurred</h3>
                <p>{error}</p>
                <p>Please verify that the backend product list endpoint (`/api/products/list.php`) is running correctly.</p>
            </div>
        );
    }

    return (
        <div className="products-page" style={{ padding: '20px' }}>
            <h2 className="page-title" style={{ textAlign: 'center', marginBottom: '30px' }}>🛒 Our Product Catalog ({products.length} Items)</h2>
            
            {products.length > 0 ? (
                <div className="products-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                    gap: '25px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}> 
                    {products.map((product) => (
                        <ProductCard key={product.product_id} product={product} /> 
                    ))}
                </div>
            ) : (
                <p className="no-products-message" style={{ textAlign: 'center', padding: '50px', border: '1px dashed #ccc' }}>
                    No products available. The catalog is empty.
                </p>
            )}
        </div>
    );
};

export default ProductsPage;