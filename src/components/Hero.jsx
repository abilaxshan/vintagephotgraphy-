import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section id="home" ref={ref} style={{
      height: '100vh',
      width: '100%',
      maxWidth: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: 0,
      color: 'var(--color-text)',
      perspective: '1000px'
    }}>
      {/* Background Image with Parallax */}
      <motion.div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(/assets/hero-camera.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -1,
        filter: 'sepia(0.2) contrast(1.2) brightness(0.6)',
        y: yBg
      }}></motion.div>

      {/* Content with Parallax and 3D Tilt */}
      <motion.div
        className="container"
        style={{
          position: 'relative',
          textAlign: 'center',
          zIndex: 1,
          y: yText,
          opacity: opacityText
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <motion.h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            marginBottom: '1.5rem',
            lineHeight: '1.1',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}
          whileHover={{
            rotateX: 10,
            rotateY: -10,
            scale: 1.05,
            transition: { type: "spring", stiffness: 300 }
          }}
        >
          Vintage <br /> Photography <br /> Studio
        </motion.h1>
        <motion.p
          className="handwritten"
          style={{
            fontSize: '2rem',
            color: 'var(--color-accent)',
            marginBottom: '3rem',
            transform: 'rotate(-2deg)',
            display: 'inline-block'
          }}
          animate={{
            rotate: [-2, 2, -2],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Capturing Timeless Moments
        </motion.p>
        <div>
          <motion.a
            href="#gallery"
            className="btn"
            style={{
              borderColor: 'var(--color-text)',
              color: 'var(--color-text)',
              padding: '1rem 3rem',
              fontSize: '0.9rem',
              display: 'inline-block'
            }}
            whileHover={{
              scale: 1.1,
              backgroundColor: 'var(--color-text)',
              color: 'var(--color-bg)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            View More
          </motion.a>
        </div>
      </motion.div>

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
