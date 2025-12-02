import React from 'react';

const Pricing = () => {
    return (
        <section id="pricing" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '1rem',
                        color: 'var(--color-text)'
                    }}>
                        Investment
                    </h2>
                    <p style={{
                        maxWidth: '600px',
                        margin: '0 auto',
                        fontSize: '1.1rem',
                        color: '#ccc',
                        lineHeight: '1.8'
                    }}>
                        Photography is an investment in memories. All packages include high-resolution digital files and a selection of fine art prints.
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        padding: '4rem',
                        border: '1px solid var(--color-accent)',
                        position: 'relative',
                        textAlign: 'center',
                        maxWidth: '600px',
                        width: '100%',
                        background: 'rgba(184, 134, 11, 0.05)'
                    }}>
                        {/* Decorative corners */}
                        <div style={{ position: 'absolute', top: '-1px', left: '-1px', width: '20px', height: '20px', borderTop: '2px solid var(--color-accent)', borderLeft: '2px solid var(--color-accent)' }}></div>
                        <div style={{ position: 'absolute', top: '-1px', right: '-1px', width: '20px', height: '20px', borderTop: '2px solid var(--color-accent)', borderRight: '2px solid var(--color-accent)' }}></div>
                        <div style={{ position: 'absolute', bottom: '-1px', left: '-1px', width: '20px', height: '20px', borderBottom: '2px solid var(--color-accent)', borderLeft: '2px solid var(--color-accent)' }}></div>
                        <div style={{ position: 'absolute', bottom: '-1px', right: '-1px', width: '20px', height: '20px', borderBottom: '2px solid var(--color-accent)', borderRight: '2px solid var(--color-accent)' }}></div>

                        <h3 style={{
                            fontSize: '2.5rem',
                            marginBottom: '1rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--color-text)'
                        }}>
                            Full Day Coverage
                        </h3>
                        <p style={{
                            fontSize: '3.5rem',
                            fontFamily: 'var(--font-serif)',
                            marginBottom: '2rem',
                            color: 'var(--color-accent)'
                        }}>
                            $3,500
                        </p>
                        <ul style={{
                            listStyle: 'none',
                            textAlign: 'center',
                            marginBottom: '3rem',
                            lineHeight: '2.5',
                            color: '#ccc',
                            fontSize: '1.1rem'
                        }}>
                            <li>8 Hours of Coverage</li>
                            <li>Second Shooter</li>
                            <li>Online Gallery</li>
                            <li>Leather-bound Album</li>
                        </ul>
                        <a href="#contact" className="btn" style={{ width: '100%' }}>
                            Inquire Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
