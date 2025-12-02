import React from 'react';

const Portfolio = () => {
    const items = [
        { id: 1, src: '/assets/gallery-portrait.png', title: 'Portraiture', category: 'Studio' },
        { id: 2, src: '/assets/gallery-landscape.png', title: 'Landscapes', category: 'Nature' },
        { id: 3, src: '/assets/gallery-portrait.png', title: 'Editorial', category: 'Fashion' },
        { id: 4, src: '/assets/gallery-landscape.png', title: 'Cinematic', category: 'Urban' },
    ];

    return (
        <section id="gallery" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '1rem',
                        color: 'var(--color-text)'
                    }}>
                        Selected Works
                    </h2>
                    <p className="handwritten" style={{
                        fontSize: '2rem',
                        color: 'var(--color-accent)'
                    }}>
                        A Collection of Moments
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                }}>
                    {items.map(item => (
                        <div key={item.id} style={{
                            position: 'relative',
                            group: 'group',
                            cursor: 'pointer'
                        }}>
                            <div style={{
                                position: 'relative',
                                overflow: 'hidden',
                                border: '1px solid var(--color-border)',
                                aspectRatio: '3/4'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: 'rgba(0,0,0,0.5)',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease',
                                    zIndex: 2,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    padding: '2rem'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                    onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                                >
                                    <h3 style={{
                                        color: '#fff',
                                        fontSize: '1.5rem',
                                        marginBottom: '0.5rem',
                                        transform: 'translateY(20px)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        {item.title}
                                    </h3>
                                    <span style={{
                                        color: 'var(--color-accent)',
                                        fontFamily: 'var(--font-sans)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        fontSize: '0.8rem',
                                        transform: 'translateY(20px)',
                                        transition: 'transform 0.3s ease 0.1s'
                                    }}>
                                        {item.category}
                                    </span>
                                </div>
                                <img src={item.src} alt={item.title} style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(0.5) sepia(0.2) contrast(1.1)',
                                    transition: 'transform 0.5s ease, filter 0.5s ease'
                                }} />
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <a href="#contact" className="btn">
                        View Full Gallery
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
