/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Diferenciais from './components/Diferenciais';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Calculator from './components/Calculator';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ServiceAreas from './components/ServiceAreas';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-brand-vibrant selection:text-brand-deep">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Diferenciais />
        <Calculator />
        <BeforeAfterSlider />
        <Portfolio />
        <ServiceAreas />
        <FAQ />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

