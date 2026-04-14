import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const ProductCatalog = ({ darkMode }) => {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedSize, setSelectedSize] = useState('M');
  const [cartCount, setCartCount] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Premium Watch',
      basePrice: 299,
      description: 'Luxury timepiece with Swiss movement',
      colors: ['black', 'silver', 'gold'],
      sizes: ['One Size'],
      images: ['⌚', '🕐', '⏰', '🕑'],
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Wireless Earbuds',
      basePrice: 149,
      description: 'High-fidelity audio with noise cancellation',
      colors: ['white', 'black', 'blue'],
      sizes: ['One Size'],
      images: ['🎧', '📱', '🔊', '🎵'],
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Designer Sneakers',
      basePrice: 189,
      description: 'Limited edition athletic footwear',
      colors: ['white', 'red', 'black'],
      sizes: ['S', 'M', 'L', 'XL'],
      images: ['👟', '👞', '🥿', '👠'],
      rating: 4.9,
    },
  ];

  const currentProduct = products[selectedProduct];

  const priceModifiers = {
    color: { black: 0, silver: 20, gold: 50, white: 0, blue: 10, red: 15 },
    size: { 'One Size': 0, S: 0, M: 10, L: 20, XL: 30 },
  };

  const finalPrice = currentProduct.basePrice + 
    (priceModifiers.color[selectedColor] || 0) + 
    (priceModifiers.size[selectedSize] || 0);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      setCartCount(prev => prev + 1);
      setIsAdding(false);
    }, 600);
  };

  const rotateProduct = (direction) => {
    setRotation(prev => direction === 'left' ? prev - 90 : prev + 90);
  };

  return (
    <motion.div 
      className="product-catalog"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="catalog-header">
        <h2>Product Showcase</h2>
        <div className="cart-indicator">
          <ShoppingCart size={24} />
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>

      <div className="product-selector">
        {products.map((product, index) => (
          <motion.button
            key={product.id}
            className={`product-tab ${selectedProduct === index ? 'active' : ''}`}
            onClick={() => {
              setSelectedProduct(index);
              setRotation(0);
              setSelectedColor(product.colors[0]);
              if (product.sizes.length > 1) {
                setSelectedSize(product.sizes[1]);
              } else {
                setSelectedSize(product.sizes[0]);
              }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {product.name}
          </motion.button>
        ))}
      </div>

      <div className="product-display">
        <motion.div 
          className="product-viewer"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="rotation-controls">
            <button onClick={() => rotateProduct('left')} className="rotate-btn">
              <ChevronLeft size={24} />
            </button>
            <button onClick={() => rotateProduct('right')} className="rotate-btn">
              <ChevronRight size={24} />
            </button>
          </div>

          <motion.div 
            className="product-image-3d"
            animate={{ rotate: rotation }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <span className="image-emoji">
              {currentProduct.images[(Math.abs(rotation) / 90) % 4]}
            </span>
          </motion.div>

          <p className="rotation-hint">Use arrows to rotate product view</p>
        </motion.div>

        <motion.div 
          className="product-details"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1>{currentProduct.name}</h1>
          
          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                fill={i < Math.floor(currentProduct.rating) ? '#ffc107' : 'none'}
                stroke={i < Math.floor(currentProduct.rating) ? '#ffc107' : 'currentColor'}
              />
            ))}
            <span>({currentProduct.rating})</span>
          </div>

          <p className="description">{currentProduct.description}</p>

          <div className="options-section">
            <div className="option-group">
              <label>Color:</label>
              <div className="color-options">
                {currentProduct.colors.map(color => (
                  <motion.button
                    key={color}
                    className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </div>

            {currentProduct.sizes.length > 1 && (
              <div className="option-group">
                <label>Size:</label>
                <div className="size-options">
                  {currentProduct.sizes.map(size => (
                    <motion.button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="price-section">
            <div className="price-display">
              <span className="base-price">${currentProduct.basePrice}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={finalPrice}
                  className="final-price"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ${finalPrice}
                </motion.span>
              </AnimatePresence>
            </div>
            
            <motion.button
              className={`add-to-cart ${isAdding ? 'adding' : ''}`}
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={20} />
              {isAdding ? 'Added!' : 'Add to Cart'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductCatalog;
