import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        { title: 'Portrait Sessions', desc: 'Intimate and personal portraits that capture your true essence.' },
        { title: 'Wedding Photography', desc: 'Documenting your special day with a cinematic and timeless approach.' },
        { title: 'Commercial', desc: 'Elevating brands with vintage-inspired visual storytelling.' },
    ];

    return (
        <section id="services" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: '#0a0a0a' }}>
            <div className="container">
                <motion.h2
                    style={{
                        textAlign: 'center',
                        marginBottom: '4rem',
                        color: 'var(--color-text)',
                        fontSize: '3rem'
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Services
                </motion.h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            style={{
                                padding: '3rem',
                                border: '1px solid var(--color-border)',
                                textAlign: 'center',
                                transition: 'border-color 0.3s ease',
                                cursor: 'default'
                            }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{
                                scale: 1.05,
                                borderColor: 'var(--color-accent)',
                                backgroundColor: 'rgba(184, 134, 11, 0.05)'
                            }}
                        >
                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '1rem',
                                color: 'var(--color-text)',
                                fontFamily: 'var(--font-serif)'
                            }}>
                                {service.title}
                            </h3>
                            <p style={{ color: '#ccc', lineHeight: '1.6' }}>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
