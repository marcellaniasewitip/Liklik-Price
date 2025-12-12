import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'; 
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AdminFooter from './components/layout/AdminFooter';
// Page components
import Index from './pages/Index';
import LoginPage from './pages/LoginPage';
import ProductsPage from './pages/ProductsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin'); 

    return (
        <div className="app-container">
            {/* 1. Header is rendered ONLY IF it's NOT the admin route */}
            {!isAdminRoute && <Header />}

            {/* 2. Main content container for page-specific components */}
            <main className="main-content">
                <Routes>
                    {/* Define all routes here */}
                    <Route path="/" element={<Index />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/contact" element={<ContactUsPage />} />
                    <Route path="/admin" element={<AdminPage />} />
                    
                    <Route path="*" element={<NotFoundPage />} /> 
                </Routes>
            </main>

            {/* 3. Footer is ALWAYS rendered (no condition needed) */}
            {isAdminRoute ? <AdminFooter /> : <Footer />}
        </div>
    );
};

export default App;