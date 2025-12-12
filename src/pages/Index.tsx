// src/pages/HomePage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { usePageContent } from '../hooks/usePageContent'; 
import { Product } from '../types/product'; 
import ProductCard from '../components/ProductCard'; 
import { useFeaturedProducts } from '../hooks/useFeaturedProducts'; 

const Index: React.FC = () => {
  // 1. Fetch Home Page dynamic content (Title, Hero Tagline)
  const { 
    content, 
    loading: contentLoading, 
    error: contentError 
} = usePageContent('home'); 

  // 2. Fetch a selection of Featured Products (optional, but professional)
  const { 
    products: featuredProducts, 
    loading: productsLoading, 
    error: productsError 
} = useFeaturedProducts(3);

  // Determine overall loading/error state
  const loading = contentLoading || productsLoading;
  const error = contentError || productsError;


  if (loading) return (
    <div className="status-message loading" role="status" aria-live="polite">
      <p>Loading Page Content and Featured Products...</p>
    </div>
  );
  
  if (error) return (
    <div className="status-message error" role="alert">
      <p>Error loading data: {error}</p>
      <p>Ensure XAMPP is running and the API is correctly configured.</p>
    </div>
  );
  
  // This case should ideally not be reached if initial data is seeded
  if (!content) return (
    <div className="status-message no-content" role="alert">
      <p>No core content found for the Home page. Check database seed.</p>
    </div>
  );

  return (
    <main className="page-content home-page" aria-labelledby="home-page-title">
       
      
      {/* 1. Brand Identity & Value Proposition Section (Static/Editable in DB) */}
      <section className="brand-identity-section">
        <h2>Liklik Price: The Smart Choice for Technology</h2>
        <p className="brand-explanation">
          The name "Liklik Price" comes from the Tok Pisin language, meaning **"Liklik Price"**. 
          We are founded on the principle of making modern technology accessible 
          without compromising quality. Our mission is to provide the latest gadgets, 
          components, and electronics with **full price transparency and the best value** in the region. 
          Every product is quality-checked, ensuring you get *liklik* (good) technology at a great price.
        </p>
        <div className="value-proposition-grid">
          <div>
            <h3>Best Value Guarantee</h3>
            <p>We constantly monitor the market to ensure our prices beat the competition, every time.</p>
          </div>
          <div>
            <h3>Quality Tested</h3>
            <p>Every item is verified by our technical team for performance and reliability before it reaches you.</p>
          </div>
        </div>
      </section>

      {/* 2. Featured Products Section - Drives traffic to the main product page */}
      <section className="featured-products-section">
        <h2> Featured Items</h2>
      </section>

      {/* 3. Hero Section - Dynamic Heading and CTA */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 id="home-page-title" className="hero-title">{content.title}</h1> 
          <p className="hero-tagline">{content.body}</p> 
          <div className="hero-cta-group">
            <Link to="/products" className="cta-button primary-cta">
              Explore Our Products &rarr;
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Index;