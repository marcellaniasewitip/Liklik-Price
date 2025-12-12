// FILE LOCATION: api.ts

export const API_BASE: string = 'http://localhost/gutpla-price/api';

const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
    
    const token = getToken();

    // 1. Prepare Headers (CRITICAL FOR JSON POSTS and AUTH)
    // NOTE: For FormData uploads (like uploadImage), Content-Type must NOT be set manually.
    const defaultHeaders: Record<string, string> = {
        ...(token && { 'Authorization': `Bearer ${token}` }),
    };

    // Only set Content-Type for POST/PUT/PATCH when the body is a string (JSON).
    if (options.method === 'POST' || options.method === 'PUT' || options.method === 'PATCH') {
        // If body is NOT a FormData object, assume JSON
        if (!(options.body instanceof FormData) && typeof options.body === 'string') {
            defaultHeaders['Content-Type'] = 'application/json';
        }
    }

    const config: RequestInit = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        } as HeadersInit, // Type assertion for TypeScript compatibility
    };

    // 2. Perform Fetch
    const response = await fetch(`${API_BASE}${endpoint}`, config);

    // 3. Handle HTTP Status Errors (400, 401, 500, etc.)
    if (!response.ok) {
        let errorBody;
        try {
            // Attempt to read the server's JSON error response
            errorBody = await response.json();
        } catch (e) {
            // This is the error if the server returned HTML/Text (like a raw PHP error)
            const statusText = response.statusText || 'Server Error';
            throw new Error(`HTTP Error ${response.status}: Failed to parse server response as JSON. Check PHP logs for output.`);
        }
        
        // Use the server's error message or fall back to status text
        const errorMessage = errorBody.message || response.statusText;
        
        throw new Error(`[API Status ${response.status}] ${errorMessage}`); 
    }

    // 4. Parse the JSON response body
    const result = await response.json();
    
    // 5. Check for Application-Level Error (PHP returns 200 but { status: 'error' })
    if (result.status === 'error') {
        // Throw an error that usePageContent can catch
        throw new Error(result.message || 'Unknown application error.');
    }

    return result;
};

const getToken = () => localStorage.getItem('userToken');

export const api = {
    admin: {
        deleteProduct: (id: number) => {
            return fetchAPI('/admin/deleteProduct.php', { 
                method: 'POST', 
                body: JSON.stringify({ product_id: id }) 
            });
        },

        getFeedback: () => {
            return fetchAPI('/admin/getFeedback.php', {
                method: 'GET',
            });
        },

        uploadImage: (formData: FormData) => fetchAPI('/admin/uploadImage.php', {
            method: 'POST',
            body: formData,
        }),
        updateContent: (data: any) => fetchAPI('/admin/updateContent.php', { method: 'POST', body: JSON.stringify(data) }),
    },

    auth: {
        login: (creds: any) => fetchAPI('/auth/login.php', { method: 'POST', body: JSON.stringify(creds) }),
        logout: () => {
            localStorage.removeItem('userToken');
            localStorage.removeItem('userName');
            localStorage.removeItem('userRole');
        },
    },
    
    products: {
        list: (params?: string) => fetchAPI(`/products/fetchProducts.php${params ? '?' + params : ''}`),
        get: (id: string) => fetchAPI(`/products/single.php?id=${id}`),
        create: (data: any) => fetchAPI('/admin/createProduct.php', { method: 'POST', body: JSON.stringify(data) }),
        update: (data: any) => fetchAPI('/admin/updateProduct.php', { method: 'POST', body: JSON.stringify(data) }),
        featured: (limit: number) => fetchAPI(`/products/featured.php?limit=${limit}`),
    },

    contact: {
        submit: (data: any) => fetchAPI('/contact/submit.php', { method: 'POST', body: JSON.stringify(data) }),
    },
    content: {
        // === CRITICAL FIX HERE: Use the correct path for your content.php ===
        // Option A: If content.php is in the root of the API folder:
        // getPage: (pageKey: string) => fetchAPI(`/content.php?page_key=${pageKey}`),
        
        // Option B: If content.php is in the 'content' subfolder (as you defined it):
        getPage: (pageKey: string) => fetchAPI(`/content/content.php?page_key=${pageKey}`), // Keeping your original path
        
        // The previous issue was likely that the path was wrong OR the server failed.
        // Assuming your original path is correct, we will keep:
        // getPage: (pageKey: string) => fetchAPI(`/content/content.php?page_key=${pageKey}`),
        
        submitContact: (data: any) => fetchAPI('/content/contact.php', { method: 'POST', body: JSON.stringify(data) }),
    },
};