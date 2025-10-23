import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-truck',
      title: 'توصيل سريع',
      description: 'توصيل خلال 24 ساعة في جميع أنحاء المدينة مع ضمان وصول الزهور طازجة'
    },
    {
      icon: 'fas fa-leaf',
      title: 'زهور طازجة',
      description: 'نضمن لك زهور طازجة ومستدامة من أفضل المزارع المحلية'
    },
    {
      icon: 'fas fa-gift',
      title: 'هدايا مجانية',
      description: 'هدايا تذكارية مع كل طلب بالإضافة إلى بطاقة معاينة مجانية'
    },
    {
      icon: 'fas fa-headset',
      title: 'دعم 24/7',
      description: 'فريق دعم متاح على مدار الساعة لمساعدتك في أي استفسار'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-title light">
          <h2>لماذا تختار Flowers.؟</h2>
          <p>نحن نقدم تجربة فريدة لعشاق الزهور والهدايا المميزة</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;