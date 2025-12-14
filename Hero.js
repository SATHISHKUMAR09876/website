// components/Hero.jsx
import React from 'react';

const Hero = () => (
  <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-4 text-center">
    <h1 className="text-5xl font-bold mb-4">Welcome to Your Company</h1>
    <p className="text-xl mb-8">Innovative solutions for modern businesses.</p>
    <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
      Get Started
    </button>
  </section>
);

export default Hero;