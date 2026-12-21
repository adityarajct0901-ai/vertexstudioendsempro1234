import Hero from './components/HeroTemp';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Hero />
      <Navbar />
      <main>
        <About />
        <Services />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}