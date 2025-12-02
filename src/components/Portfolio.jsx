import React from 'react';
import { motion } from 'framer-motion';

const Portfolio = () => {
    const images = [
        { id: 1, src: '/assets/gallery-portrait.png', title: 'Portraiture', category: 'Studio' },
        { id: 2, src: '/assets/gallery-landscape.png', title: 'Landscapes', category: 'Nature' },
        { id: 3, src: '/assets/gallery-portrait.png', title: 'Fashion', category: 'Editorial' },
        { id: 4, src: '/assets/gallery-landscape.png', title: 'Urban', category: 'Street' },
        { id: 5, src: '/assets/gallery-portrait.png', title: 'Weddings', category: 'Events' },
        { id: 6, src: '/assets/gallery-landscape.png', title: 'Travel', category: 'Documentary' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section id="gallery" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <motion.div
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '1rem',
                        color: 'var(--color-text)'
                    }}>
                        Selected Works
                    </h2>
                    <p style={{
                        maxWidth: '600px',
                        margin: '0 auto',
                        fontSize: '1.1rem',
                        color: '#ccc'
                    }}>
                        A collection of moments frozen in time, developed with care and passion.
                    </p>
                </motion.div>

                <motion.div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {images.map((img) => (
                        <motion.div
                            key={img.id}
                            variants={itemVariants}
                            style={{
                                position: 'relative',
                                height: '400px',
                                overflow: 'hidden',
                                cursor: 'pointer'
                            }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'sepia(0.2) contrast(1.1)',
                                    transition: 'transform 0.5s ease, filter 0.5s ease'
                                }}
                            />
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'rgba(0,0,0,0.4)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}
                                whileHover={{ opacity: 1 }}
                            >
                                <h3 style={{
                                    color: '#f4f1ea',
                                    fontSize: '1.5rem',
                                    marginBottom: '0.5rem',
                                    fontFamily: 'var(--font-serif)'
                                }}>{img.title}</h3>
                                <span style={{
                                    color: 'var(--color-accent)',
                                    fontFamily: 'var(--font-sans)',
                                    textTransform: 'uppercase',
                                    fontSize: '0.8rem',
                                    letterSpacing: '0.2em'
                                }}>{img.category}</span>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <motion.a
                        href="#"
                        className="btn"
                        whileHover={{ scale: 1.05, backgroundColor: 'var(--color-text)', color: 'var(--color-bg)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Full Gallery
                    </motion.a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
