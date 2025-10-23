import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>Flowers.</h3>
            <p>متجرنا يقدم أجمل الزهور الطبيعية بجودة عالية وأسعار مناسبة لتضفي البهجة على مناسباتكم الخاصة.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-pinterest-p"></i></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>روابط سريعة</h3>
            <ul>
              <li><Link to="/"><i className="fas fa-chevron-left"></i> الرئيسية</Link></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> عن المتجر</a></li>
              <li><Link to="/products"><i className="fas fa-chevron-left"></i> المتجر</Link></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> المجموعات</a></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> اتصل بنا</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>فئات المنتجات</h3>
            <ul>
              <li><a href="#"><i className="fas fa-chevron-left"></i> الورود</a></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> باقات الزفاف</a></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> نباتات الزينة</a></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> هدايا مميزة</a></li>
              <li><a href="#"><i className="fas fa-chevron-left"></i> باقات الأعياد</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>معلومات الاتصال</h3>
            <ul>
              <li><a href="#"><i className="fas fa-map-marker-alt"></i> شارع الزهور، مدينة الرياض</a></li>
              <li><a href="#"><i className="fas fa-phone"></i> +966 123 456 789</a></li>
              <li><a href="#"><i className="fas fa-envelope"></i> info@flowers.com</a></li>
              <li><a href="#"><i className="fas fa-clock"></i> يومياً من 8 صباحاً - 10 مساءً</a></li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          <p>جميع الحقوق محفوظة &copy; 2023 Flowers. | تم التصميم والتطوير بكل حب</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;