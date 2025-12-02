import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" style={{ padding: 'var(--spacing-xl) 0', overflow: 'hidden' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        style={{ position: 'relative' }}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '-20px',
                            width: '100%',
                            height: '100%',
                            border: '2px solid var(--color-accent)',
                            zIndex: 0
                        }}></div>
                        <img
                            src="/assets/photographer.png"
                            alt="Photographer"
                            style={{
                                width: '100%',
                                height: 'auto',
                                display: 'block',
                                position: 'relative',
                                zIndex: 1,
                                filter: 'grayscale(100%) contrast(1.1)',
                                transition: 'filter 0.5s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%) contrast(1)'}
                            onMouseLeave={(e) => e.target.style.filter = 'grayscale(100%) contrast(1.1)'}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    >
                        <h2 style={{
                            fontSize: '3rem',
                            marginBottom: '1.5rem',
                            color: 'var(--color-text)'
                        }}>
                            The Artist Behind the Lens
                        </h2>
                        <p style={{
                            fontSize: '1.1rem',
                            lineHeight: '1.8',
                            marginBottom: '2rem',
                            color: '#ccc'
                        }}>
                            I believe in the power of analog photography to tell stories that digital simply cannot.
                            My work is inspired by the golden age of cinema and the raw emotion of the 1960s.
                            Every shot is a carefully composed frame, designed to evoke nostalgia and timeless beauty.
                        </p>
                        <p style={{
                            fontFamily: 'var(--font-hand)',
                            fontSize: '2rem',
                            color: 'var(--color-accent)',
                            transform: 'rotate(-2deg)',
                            display: 'inline-block'
                        }}>
                            - Abi Studio
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
