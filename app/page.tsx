import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import QuoteBand from './components/QuoteBand';
import Reviews from './components/Reviews';
import Area from './components/Area';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCallBar from './components/MobileCallBar';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Process />
        <QuoteBand />
        <Reviews />
        <Area />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
