import React from 'react';

const Orders = () => {
  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', textAlign: 'center' }}>
      <div className="container">
        <div className="section-title">
          <h2>طلباتي</h2>
          <p>إدارة وتتبع جميع طلباتك السابقة والحالية</p>
        </div>
        <div style={{ padding: '50px 0' }}>
          <p>لا توجد طلبات حالية</p>
        </div>
      </div>
    </div>
  );
};

export default Orders;