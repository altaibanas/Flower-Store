import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container hero-content">
        <h1>اكتشف مجموعاتنا الجديدة</h1>
        <p>لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسسينغ إليت. إكسسيبتوري، كويد؟ ريسيئنديس أوت بورو إيست توتام.</p>
        <div className="hero-btns">
          <Link to="/categories" className="btn">اكتشف المزيد</Link>
          <Link to="/products" className="btn btn-outline">عرض المنتجات</Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;