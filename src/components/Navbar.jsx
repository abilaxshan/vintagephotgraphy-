import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            transition: 'background-color 0.3s ease, padding 0.3s ease',
            backgroundColor: scrolled ? 'rgba(17, 17, 17, 0.95)' : 'transparent',
            padding: scrolled ? '1rem 0' : '2rem 0',
            borderBottom: scrolled ? '1px solid var(--color-border)' : 'none'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div className="logo" style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'var(--color-text)',
                    letterSpacing: '0.1em'
                }}>
                    ABI STUDIO
                </div>
                <ul style={{
                    display: 'flex',
                    listStyle: 'none',
                    gap: '2rem'
                }}>
                    {['Home', 'About', 'Gallery', 'Contact'].map((item) => (
                        <li key={item}>
                            <a href={`#${item.toLowerCase()}`} style={{
                                textDecoration: 'none',
                                color: 'var(--color-text)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                transition: 'color 0.3s ease'
                            }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--color-text)'}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
