import { useState, useEffect } from 'react';
import { Product } from '../types/product'; 
import { api } from '../constants/api'; 

export const useFeaturedProducts = (limit: number = 3) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFeatured = async () => {
            setLoading(true);
            setError(null);
            try {
                const rawData = await api.products.featured(limit);
                
                if (rawData.status === 'error') {
                    throw new Error(`API Error: ${rawData.message}`);
                }

                const processedProducts = rawData.data.map((p: any) => ({
                    ...p,
                    price: parseFloat(p.price) 
                }));
                
                setProducts(processedProducts);

            } catch (err: any) {
                setError(err.message || "Error fetching featured products. Check DB connection.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, [limit]);

    return { products, loading, error };
};