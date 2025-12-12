import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {

  const rawPrice = product.price as unknown as string;
  const priceValue = parseFloat(rawPrice) || 0; 
  const formattedPrice = `K${priceValue.toFixed(2)}`;
  
  const descriptionText = product.description || '';
  const truncatedDescription = descriptionText.length > 70 
    ? `${descriptionText.substring(0, 67)}...` 
    : descriptionText;
  
  const productDetailUrl = `/products/${product.product_id}`;

  return (
    <Link 
      to={productDetailUrl} 
      className="product-card-link-wrapper"
      data-product-id={product.product_id}
      title={`View details for ${product.name}`}
    >
      <div className="product-card">
        
        {/* 1. Image Area - This will take up a proportionate space */}
        <div className="product-card-image-wrapper">
          <img 
            src={product.image_url} 
            alt={`Image of ${product.name}`} 
            className="product-card-image"
            loading="lazy" 
          />
        </div>

        {/* 2. Details Area - Structured for flexible vertical layout */}
        <div className="product-card-details-container">
          
          {/* Title - Truncated single-line title for clean look */}
          <h3 className="product-card-name">
            {product.name}
          </h3>
          
          {/* Price - Prominent display */}
          <p className="product-card-price">
            <span className="price-value">{formattedPrice}</span>
          </p>

          {/* Description - Subtler, truncated text (now has more space) */}
          <p className="product-card-description">
            {truncatedDescription}
          </p>

        </div>
      </div>
    </Link>
  );
};

export default ProductCard;