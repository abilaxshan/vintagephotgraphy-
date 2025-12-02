import React from 'react';

const Services = () => {
    const services = [
        { title: 'Portrait Sessions', desc: 'Capturing your essence in a timeless style.', price: 'Starting at $300' },
        { title: 'Wedding Photography', desc: 'Documenting your love story with cinematic flair.', price: 'Starting at $2500' },
        { title: 'Editorial & Fashion', desc: 'Stylized shoots for brands and portfolios.', price: 'Custom Quote' },
    ];

    return (
        <section id="services" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <h2 style={{
                    textAlign: 'center',
                    marginBottom: '4rem',
                    color: 'var(--color-text)'
                }}>
                    Services
                </h2>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2rem',
                    flexWrap: 'wrap'
                }}>
                    {services.map((service, index) => (
                        <div key={index} style={{
                            flex: '1 1 300px',
                            padding: '3rem 2rem',
                            border: '1px solid var(--color-border)',
                            textAlign: 'center',
                            backgroundColor: 'rgba(255,255,255,0.02)',
                            transition: 'transform 0.3s ease, border-color 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.borderColor = 'var(--color-accent)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = 'var(--color-border)';
                            }}
                        >
                            <h3 style={{
                                marginBottom: '1.5rem',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.8rem',
                                color: 'var(--color-text)'
                            }}>
                                {service.title}
                            </h3>
                            <p style={{
                                marginBottom: '2rem',
                                color: '#ccc',
                                lineHeight: '1.8'
                            }}>
                                {service.desc}
                            </p>
                            <p style={{
                                fontWeight: 'bold',
                                fontFamily: 'var(--font-sans)',
                                color: 'var(--color-accent)',
                                fontSize: '1.2rem',
                                letterSpacing: '0.1em'
                            }}>
                                {service.price}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
