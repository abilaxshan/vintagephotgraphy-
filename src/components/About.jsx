import React from 'react';

const About = () => {
    return (
        <section id="about" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '4rem',
                alignItems: 'center'
            }}>
                {/* Image Side */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        top: '-1rem',
                        left: '-1rem',
                        width: '100%',
                        height: '100%',
                        border: '1px solid var(--color-accent)',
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
                            filter: 'sepia(0.2) contrast(1.1) grayscale(0.2)'
                        }}
                    />
                </div>

                {/* Text Side */}
                <div>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '2rem',
                        color: 'var(--color-text)'
                    }}>
                        About The Studio
                    </h2>
                    <h3 className="handwritten" style={{
                        fontSize: '2rem',
                        marginBottom: '1.5rem',
                        color: 'var(--color-accent)'
                    }}>
                        Preserving Memories in Silver & Light
                    </h3>
                    <p style={{
                        marginBottom: '1.5rem',
                        fontSize: '1.1rem',
                        color: '#ccc'
                    }}>
                        We believe that photography is more than just capturing an image; it's about freezing a moment in time, preserving an emotion, and telling a story that transcends generations.
                    </p>
                    <p style={{
                        marginBottom: '2rem',
                        fontSize: '1.1rem',
                        color: '#ccc'
                    }}>
                        Inspired by the golden age of film, our studio combines vintage aesthetics with modern techniques to create timeless portraits that feel authentic and nostalgic.
                    </p>
                    <a href="#contact" className="btn">
                        Get in Touch
                    </a>
                </div>
            </div>
        </section>
    );
};

export default About;
