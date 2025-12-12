import React, { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { api } from '../constants/api'; 

const RECAPTCHA_SITE_KEY = '6LfW2ycsAAAAACzMPcGH2x8FAuJMvJVo33brS2cs'; 

interface FormData {
    name: string;
    email: string;
    message: string;
}

const ContactUsPage: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Sending...');

        // 1. Get reCAPTCHA Token
        const recaptchaToken = recaptchaRef.current?.getValue();

        if (!recaptchaToken) {
            setStatus('Error: Please complete the reCAPTCHA verification.');
            return;
        }

        // Combine form data and reCAPTCHA token for the payload
        const payload = { ...formData, recaptchaToken };

        try {
            // 2. Send data to PHP Backend using the centralized API client
            // api.content.submitContact handles the token inclusion and POST method
            const result = await api.content.submitContact(payload);

            if (result.status === 'success') {
                setStatus(`Success: ${result.message}`);
                setFormData({ name: '', email: '', message: '' });
            } else {
                // Handle application-level errors (e.g., failed reCAPTCHA verification on the backend)
                setStatus(`Error: ${result.message}`);
            }

        } catch (error: any) {
            // Catches network errors or non-200 HTTP statuses thrown by fetchAPI
            setStatus(`Network Error: ${error.message || 'Could not reach the server.'}`);
            console.error('Contact Form Submission Error:', error);
        } finally {
            // Reset reCAPTCHA widget after submission attempt
            recaptchaRef.current?.reset();
        }
    };

    const statusStyle = status.startsWith('Success') ? 'green' : (status.startsWith('Error') || status.startsWith('Network Error') ? 'red' : 'gray');

    return (
        <div className="page-content contact-us-page" style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
            <h2> Get In Touch</h2>
            <p>We're here to help with any questions regarding our products, orders, or technical support.</p>

            <section>
                <h3>Send Us a Message</h3>
                <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
                    <form onSubmit={handleSubmit}>
                        
                        <input 
                            type="text" 
                            name="name"
                            placeholder="Your Name" 
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '10px', margin: '5px 0' }} 
                        />
                        
                        <input 
                            type="email" 
                            name="email"
                            placeholder="Your Email" 
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '10px', margin: '5px 0' }} 
                        />
                        
                        <textarea 
                            name="message"
                            placeholder="Your Message" 
                            rows={4} 
                            value={formData.message}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
                        ></textarea>
                        
                        {/* 3. reCAPTCHA Widget (Anti-Spam Security) */}
                        <div style={{ margin: '15px 0' }}>
                            <ReCAPTCHA
                                sitekey={RECAPTCHA_SITE_KEY}
                                ref={recaptchaRef}
                            />
                        </div>

                        {/* Status Message */}
                        {status && <p style={{ margin: '10px 0', color: statusStyle }}>{status}</p>}

                        {/* Submit Button */}
                        <button 
                            type="submit" 
                            disabled={status.startsWith('Sending')}
                            style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', opacity: status.startsWith('Sending') ? 0.7 : 1 }}
                        >
                            {status.startsWith('Sending') ? 'Sending...' : 'Submit Message'}
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default ContactUsPage;