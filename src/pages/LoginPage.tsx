import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import { FaArrowLeft } from 'react-icons/fa'; 
import { api } from '../constants/api'; 

const LoginPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('');
        setIsLoading(true);

        if (!username || !password) {
            setStatus('Please enter both username/email and password.');
            setIsLoading(false);
            return;
        }

        const credentials = { identifier: username, password };

        try {
            const result = await api.auth.login(credentials);
            

            if (result.status === 'success' && result.token) {
                const rawUserRole = result.role || 'user';
                                
                setStatus(`Login successful! Redirecting as ${rawUserRole}...`);
                
                localStorage.setItem('userToken', result.token); 
                localStorage.setItem('userName', result.username);
                localStorage.setItem('userRole', rawUserRole);

                let redirectPath = '/'; 
                if (rawUserRole.toLowerCase() === 'admin') { 
                    redirectPath = '/admin';
                }
                
                setTimeout(() => {
                    navigate(redirectPath); 
                }, 500);
                
            } else {
                setStatus(`Login failed: ${result.message || 'Invalid credentials or missing token.'}. Please check your credentials and try again.`);
            }

        } catch (error: any) {
            const userFriendlyError = error.message.replace(/\[API Status \d+\]\s*/, ''); 
            
            setStatus(`Login failed: ${userFriendlyError || 'Network error: Could not reach the authentication server.'}`);
            
        } finally {
            if (!status.includes('successful')) {
                setIsLoading(false);
            }
        }
    };
    
    const handleGoBack = () => {
        navigate('/');
    };

    return (
        <div className="page-content login-page-container">
            <div className="login-box">
                
                <button 
                    onClick={handleGoBack} 
                    className="back-home-button" 
                    aria-label="Back to Home Page"
                >
                    <FaArrowLeft /> Back to Home
                </button>
                
                <h2 className="login-title">Welcome Back to Liklik Price</h2>
                <p className="login-tagline">Log in to view your orders and personalized deals.</p>
                
                <form onSubmit={handleSubmit} className="login-form">
                    
                    <div className="form-group">
                        <label htmlFor="username-input">Username or Email:</label>
                        <input
                            id="username-input"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Enter username or email"
                            autoComplete="username"
                            disabled={isLoading}
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password-input">Password:</label>
                        <input
                            id="password-input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            disabled={isLoading}
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="login-button primary-cta" 
                        disabled={isLoading}
                    >
                        {isLoading ? 'Authenticating...' : 'Log In'}
                    </button>
                    
                    {status && (
                        <p className={`status-message ${status.includes('failed') || status.includes('error') ? 'error' : 'success'}`}>
                            {status}
                        </p>
                    )}
                </form>
                
                <div className="login-footer">
                    <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
                    <p><Link to="/forgot-password">Forgot Password?</Link></p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;