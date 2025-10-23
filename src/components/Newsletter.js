import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed with email:', email);
    setEmail('');
    alert('شكراً للاشتراك في نشرتنا الإخبارية!');
  };

  return (
    <section className="newsletter">
      <div className="container newsletter-content">
        <h2>اشترك في نشرتنا الإخبارية</h2>
        <p>كن أول من يعرف عن العروض الخاصة والمنتجات الجديدة والمزيد</p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="ادخل بريدك الإلكتروني" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button type="submit">اشتراك <i className="fas fa-paper-plane"></i></button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;