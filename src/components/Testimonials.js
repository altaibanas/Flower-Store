import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      name: "سارة محمد",
      since: "عميلة منذ 2020",
      rating: 5,
      text: "تجربة رائعة! الزهور وصلت طازجة وجميلة أكثر مما توقعت. التوصيل كان في الوقت المحدد تماماً. شكراً لفريق Flowers. على الاهتمام بالتفاصيل!"
    },
    {
      avatar: "https://randomuser.me/api/portraits/men/54.jpg",
      name: "أحمد خالد",
      since: "عميل منذ 2021",
      rating: 4.5,
      text: "طلبنا باقة زفاف وكانت مذهلة! فريق التصميم تفاعل مع أفكارنا وحققوا ما كنا نحلم به. الجميع أعجب بالزهور والإبداع في التصميم."
    },
    {
      avatar: "https://randomuser.me/api/portraits/women/67.jpg",
      name: "نورة عبدالله",
      since: "عميلة منذ 2022",
      rating: 5,
      text: "أطلب من Flowers. بانتظام وأنا سعيدة جداً بالجودة المستمرة. خدمة العملاء ممتازة دائماً. أنصح الجميع بتجربة متجرهم الرائع!"
    }
  ];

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
    <section className="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>آراء عملائنا</h2>
          <p>انطباعات وتجارب العملاء الذين استخدموا خدماتنا</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="client-avatar">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                </div>
                <div className="client-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.since}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <p className="testimonial-text">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;