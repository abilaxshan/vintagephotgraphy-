import React from 'react';

const Hero = () => {
  return (
    <section id="home" style={{
      height: '100vh',
      width: '100%',
      maxWidth: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: 0,
      color: 'var(--color-text)'
    }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(/assets/hero-camera.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -1,
        filter: 'sepia(0.2) contrast(1.2) brightness(0.6)'
      }}></div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', textAlign: 'center', zIndex: 1 }}>
        <h1 style={{
          fontSize: 'clamp(3rem, 8vw, 6rem)',
          marginBottom: '1.5rem',
          lineHeight: '1.1',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          Vintage <br /> Photography <br /> Studio
        </h1>
        <p className="handwritten" style={{
          fontSize: '2rem',
          color: 'var(--color-accent)',
          marginBottom: '3rem',
          transform: 'rotate(-2deg)'
        }}>
          Capturing Timeless Moments
        </p>
        <a href="#gallery" className="btn" style={{
          borderColor: 'var(--color-text)',
          color: 'var(--color-text)',
          padding: '1rem 3rem',
          fontSize: '0.9rem'
        }}>
          View More
        </a>
      </div>

      {/* Film Burn Effect Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(45deg, rgba(184, 134, 11, 0.1), rgba(0,0,0,0))',
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
        animation: 'filmBurn 8s infinite reverse'
      }}></div>
    </section>
  );
};

export default Hero;
