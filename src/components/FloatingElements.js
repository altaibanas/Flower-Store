import React, { useEffect } from 'react';

const FloatingElements = () => {
  useEffect(() => {
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((el, index) => {
      el.style.animationDelay = `${index * 2}s`;
    });
  }, []);

  return (
    <>
      <div className="floating-element flower" style={{top: '10%', left: '5%'}}>
        <i className="fas fa-spa"></i>
      </div>
      <div className="floating-element flower" style={{top: '25%', right: '8%'}}>
        <i className="fas fa-leaf"></i>
      </div>
      <div className="floating-element circle" style={{bottom: '15%', left: '7%'}}></div>
      <div className="floating-element circle" style={{top: '40%', right: '12%', width: '120px', height: '120px', borderWidth: '8px'}}></div>
    </>
  );
};

export default FloatingElements;