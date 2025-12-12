// src/hooks/usePageContent.ts

import { useState, useEffect, useCallback } from 'react';
import { api } from '../constants/api'; 
import { PageContent } from '../types/pageContent'; 

// Define the shape of the result returned by the hook
interface UsePageContentResult {
    content: PageContent | null;
    loading: boolean;
    error: string | null;
    
    // Function to update content in the database (used in Admin Panel)
    updateContent: (updatedData: PageContent) => Promise<string>;
    
    // Function to re-run the fetch operation
    refetch: () => void;
}

/**
 * Custom hook for fetching dynamic page content from the CMS API.
 * It manages state, loading, errors, and provides a default content fallback.
 * @param pageKey The unique key (slug) for the content item (e.g., 'home', 'about_us').
 */
export const usePageContent = (pageKey: string | null): UsePageContentResult => {
    const [content, setContent] = useState<PageContent | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // --- Content Fetching Logic ---
    const fetchContent = useCallback(async (key: string) => {
        setLoading(true);
        setError(null);
        setContent(null); 

        // Define a function to generate the default fallback content structure
        const generateFallback = (k: string): PageContent => ({
            page_key: k,
            title: `Content Not Set: ${k}`,
            body: 'This content has not been set by the administrator. Please update it in the Admin Content Manager.',
            last_updated: new Date().toISOString(),
        });

        try {
            // Call the API endpoint
            // The API wrapper (api.ts) handles network and generic HTTP errors by throwing an Error object.
            const result = await api.content.getPage(key); 
            
            // Check for success status and whether data was returned
            if (result.status === 'success' && result.data) {
                // Success: Content found and returned under the 'data' key (matching fixed content.php)
                setContent(result.data as PageContent);
            } 
            else if (result.status === 'success' && !result.data) {
                // Success: API returned 200/success but the content key was not found (data is null)
                // We use the designed fallback content to display a message to the admin/user
                setContent(generateFallback(key));
            }
            else {
                // Fail: Should be caught by the API wrapper, but included for defense
                throw new Error(result.message || 'Failed to fetch content details with an unknown error.');
            }

        } catch (err: any) {
            // This catches network errors, JSON parsing errors (e.g., HTML output), 
            // and application-level errors thrown by the api.ts wrapper.
            const errorMessage = err.message || 'Network error during content fetch.';
            setError(errorMessage);
            console.error("Content Fetch Error:", err);
            
            // Optional: If a critical error occurs, load fallback content as a last resort
            // setContent(generateFallback(key)); 
        } finally {
            setLoading(false);
        }
    }, []); 

    // --- Content Updating Logic (Used in Admin Panel) ---
    const updateContent = async (updatedData: PageContent): Promise<string> => {
        setLoading(true);
        setError(null);
        
        try {
            // Call the API endpoint to update the content
            const result = await api.admin.updateContent(updatedData);

            if (result.status === 'success') {
                // Reflect the successful update immediately in the local state
                setContent(updatedData); 
                return `Success: ${result.message}`;
            } else {
                // Server returned an application-level error (status: 'error')
                throw new Error(result.message || 'Update failed on the server.');
            }
        } catch (err: any) {
            // Catches network errors or errors thrown by the api.ts wrapper (e.g., SyntaxError from HTML output)
            const message = err.message || 'Network error during content update.';
            setError(message);
            console.error("Content Update Error:", err);
            return `Error: ${message}`; // Return the error message string to the caller
        } finally {
            setLoading(false);
        }
    };

    // --- Effect for Initial Fetch / pageKey Change ---
    useEffect(() => {
        if (pageKey) {
            fetchContent(pageKey);
        } else {
            // Reset state if pageKey is null (e.g., component unmounts or conditional rendering)
            setContent(null);
            setError(null);
        }
    }, [pageKey, fetchContent]); 
    
    // --- Refetch Function ---
    const refetch = useCallback(() => {
        if (pageKey) {
            fetchContent(pageKey);
        }
    }, [pageKey, fetchContent]);

    return { content, loading, error, updateContent, refetch };
};