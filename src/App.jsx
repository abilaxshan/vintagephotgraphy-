import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Shutter from './components/Shutter';
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP } from 'react-icons/fa';

function App() {
  return (
    <div className="App">
      <Shutter />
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
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {[FaInstagram, FaFacebookF, FaTwitter, FaPinterestP].map((Icon, index) => (
            <a key={index} href="#" style={{
              color: 'var(--color-accent)',
              fontSize: '1.5rem',
              transition: 'transform 0.3s ease, color 0.3s ease',
              display: 'inline-block'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.2)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.color = 'var(--color-accent)';
              }}
            >
              <Icon />
            </a>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>
          &copy; {new Date().getFullYear()} Abi Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
