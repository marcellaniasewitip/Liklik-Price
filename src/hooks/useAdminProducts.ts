
import { useState, useEffect } from 'react';
import { Product } from '../types/product'; 
import { api } from '../constants/api'; 

export const useAdminProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const rawData = await api.products.list(); 
            
            if (rawData.status === 'error') {
                throw new Error(`API Error: ${rawData.message}`);
            }
            
            const processedProducts = rawData.data.map((p: any) => ({
                ...p,
                price: parseFloat(p.price) 
            }));

            setProducts(processedProducts);
        } catch (e: any) {
            setError(e.message || 'Failed to fetch product list. Check API server.');
            console.error("Fetching error:", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return { products, loading, error, fetchProducts };
};