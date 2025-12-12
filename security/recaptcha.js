import axios from 'axios';

// This key is loaded from the environment variables in a real scenario
const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET || '6LfW2ycsAAAAAKEo11xqxe9L9pRoBj8CldmqntB1'; 

/**
 * Verifies the reCAPTCHA token provided by the client.
 * This function runs ONLY on the Node.js server.
 * @param {string} token - The reCAPTCHA response token from the frontend.
 * @returns {Promise<boolean>} True if verification passes.
 */
export const verifyRecaptcha = async (token) => {
    if (!token) return false;

    const url = 'https://www.google.com/recaptcha/api/siteverify';
    
    try {
        const response = await axios.post(url, null, {
            params: {
                secret: RECAPTCHA_SECRET_KEY,
                response: token
            }
        });

        // The 'success' field in the Google response determines if it's valid
        return response.data.success; 

    } catch (error) {
        console.error("reCAPTCHA API Error:", error.message);
        return false;
    }
};