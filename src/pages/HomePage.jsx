import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import Blogs from '@/components/Blogs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Yuliana Fadhilah - K3 Specialist & Risk Assessment Expert</title>
        <meta 
          name="description" 
          content="Portfolio Yuliana Fadhilah - Keselamatan & Kesehatan Kerja Specialist dengan keahlian dalam Risk Assessment, Hazard Analysis, dan Graphic Design untuk kampanye K3 yang efektif." 
        />
      </Helmet>
      
      <div className="min-h-screen">
        <Header />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Blogs />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default HomePage;