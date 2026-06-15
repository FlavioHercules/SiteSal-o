import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Treatments from './components/Treatments';
import AIConsultation from './components/AIConsultation';
import About from './components/About';
import Technology from './components/Technology';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />

      <section id="inicio">
        <Hero />
      </section>

      <section id="sobre">
        <About />
      </section>

      <section id="tratamentos">
        <Treatments />
      </section>

      <section id="tecnologias">
        <Technology />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="contato">
        <Contact />
      </section>

      {/* Seções extras fora do menu */}
      <Features />
      <AIConsultation />
      <Testimonials />

      <Footer />
    </>
  );
}

export default App;