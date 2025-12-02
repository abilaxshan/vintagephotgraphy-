import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Pricing />
      <Contact />

      {/* Footer */}
      <footer style={{
        backgroundColor: '#0a0a0a',
        color: 'var(--color-accent)',
        padding: '3rem 2rem',
        textAlign: 'center',
        borderTop: '1px solid var(--color-border)'
      }}>
        <p style={{ fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>
          &copy; {new Date().getFullYear()} Abi Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
