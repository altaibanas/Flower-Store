import React, { useState } from 'react';

const Products = () => {
  const [cartCount, setCartCount] = useState(3);

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "باقة زهور الربيع",
      tag: "جديد",
      rating: 4.5,
      reviews: 24,
      currentPrice: "$12",
      oldPrice: "$15"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "باقة الورود الحمراء",
      tag: "الأكثر مبيعاً",
      rating: 5,
      reviews: 42,
      currentPrice: "$18",
      oldPrice: "$22"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1512237798647-84b57b22b517?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "باقة الأوركيد",
      tag: null,
      rating: 4,
      reviews: 18,
      currentPrice: "$25",
      oldPrice: "$30"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "باقة الزهور البرية",
      tag: "عرض خاص",
      rating: 3.5,
      reviews: 15,
      currentPrice: "$15",
      oldPrice: "$20"
    }
  ];

  const handleAddToCart = (productId) => {
    const button = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i className="fas fa-check"></i> تمت الإضافة!';
    button.style.backgroundColor = '#20c997';
    button.style.color = '#fff';
    button.style.borderColor = '#20c997';
    
    setCartCount(prevCount => prevCount + 1);
    
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
      cartIcon.style.transform = 'scale(1)';
    }, 300);
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.style.backgroundColor = 'transparent';
      button.style.color = '#e83e8c';
      button.style.borderColor = '#e83e8c';
    }, 2000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }
    
    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }
    
    return stars;
  };

  return (
    <section className="products" id="products"> 
      <div className="container">
        <div className="section-title">
          <h2>أحدث المنتجات</h2>
          <p>استمتع بأجمل تشكيلة من الزهور والهدايا المميزة بأسعار تنافسية</p>
        </div>
        
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.title} />
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <div className="product-actions">
                  <a href="#" className="action-btn"><i className="fas fa-heart"></i></a>
                  <a href="#" className="action-btn"><i className="fas fa-eye"></i></a>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <div className="product-rating">
                  {renderStars(product.rating)}
                  <span>({product.reviews} تقييم)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">{product.currentPrice}</span>
                  <span className="old-price">{product.oldPrice}</span>
                </div>
                <button 
                  className="add-to-cart" 
                  data-id={product.id}
                  onClick={() => handleAddToCart(product.id)}
                >
                  <i className="fas fa-shopping-cart"></i> أضف إلى السلة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;