import { Suspense, lazy } from 'react';
import Hero from '../components/Hero';
import WhyChoose from '../components/WhyChoose';
import Projects from '../components/Projects';

// Below-the-fold sections: split out of the initial HomePage chunk so
// they're fetched only as the user scrolls toward them.
const ResaleProperties = lazy(() => import('../components/ResaleProperties'));
const About = lazy(() => import('../components/About'));
const Safety = lazy(() => import('../components/Safety'));
const Investment = lazy(() => import('../components/Investment'));
const Testimonials = lazy(() => import('../components/Testimonials'));
const Gallery = lazy(() => import('../components/Gallery'));
const Amenities = lazy(() => import('../components/Amenities'));
const JoinUs = lazy(() => import('../components/JoinUs'));
const FAQ = lazy(() => import('../components/FAQ'));
const Contact = lazy(() => import('../components/Contact'));

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChoose />
      <Projects />
      <Suspense fallback={null}>
        <ResaleProperties />
        <About />
        <Safety />
        <Investment />
        <Testimonials />
        <Gallery />
        <Amenities />
        <JoinUs />
        <FAQ />
        <Contact />
      </Suspense>
    </>
  );
}
