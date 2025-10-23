import React from 'react';
import FloatingElements from '../components/FloatingElements';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Products from '../components/Products';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <FloatingElements />
      <Hero />
     <Categories/>
      <Products />
      <Features />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Home;