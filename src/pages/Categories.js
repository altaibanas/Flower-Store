import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    {
      icon: 'fas fa-rose',
      title: 'الورود',
      description: 'أجمل تشكيلة من الورود الطازجة بأنواعها وألوانها المميزة'
    },
    {
      icon: 'fas fa-glass-cheers',
      title: 'زفاف',
      description: 'باقات زفاف رائعة تتناسب مع أجمل أيام حياتك'
    },
    {
      icon: 'fas fa-gift',
      title: 'هدايا',
      description: 'تشكيلة مميزة من الهدايا المصاحبة للزهور لتقديمها لأحبائك'
    },
    {
      icon: 'fas fa-seedling',
      title: 'نباتات',
      description: 'نباتات زينة داخلية وخارجية لإضفاء الحياة على مساحتك'
    }
  ];

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <section className="categories">
        <div className="container">
          <div className="section-title">
            <h2>جميع الفئات</h2>
            <p>اكتشف تشكيلتنا الواسعة من الزهور والهدايا المصممة بعناية لكل المناسبات</p>
          </div>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-icon">
                  <i className={category.icon}></i>
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <Link to="/products" className="btn btn-outline">تصفح الفئة</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Categories;