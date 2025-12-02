import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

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
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                transition: 'background-color 0.3s ease, padding 0.3s ease',
                backgroundColor: scrolled ? 'rgba(17, 17, 17, 0.95)' : 'transparent',
                padding: scrolled ? '1rem 0' : '2rem 0',
                borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
                backdropFilter: scrolled ? 'blur(10px)' : 'none'
            }}
        >
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Graphic Logo Placeholder */}
                <motion.div
                    className="logo"
                    whileHover={{ scale: 1.05 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{
                        width: '40px',
                        height: '40px',
                        border: '2px solid var(--color-accent)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'relative',
                        transform: 'rotate(45deg)'
                    }}>
                        <div style={{
                            width: '20px',
                            height: '20px',
                            backgroundColor: 'var(--color-text)',
                            borderRadius: '50%'
                        }}></div>
                    </div>
                    <div style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        color: 'var(--color-text)',
                        letterSpacing: '0.1em',
                        display: 'flex',
                        flexDirection: 'column',
                        lineHeight: '1'
                    }}>
                        <span>ABI</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-accent)', letterSpacing: '0.3em' }}>STUDIO</span>
                    </div>
                </motion.div>

                <ul style={{
                    display: 'flex',
                    listStyle: 'none',
                    gap: '2rem'
                }}>
                    {['Home', 'About', 'Gallery', 'Contact'].map((item, index) => (
                        <motion.li
                            key={item}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                        >
                            <a href={`#${item.toLowerCase()}`} style={{
                                textDecoration: 'none',
                                color: 'var(--color-text)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                position: 'relative'
                            }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--color-text)'}
                            >
                                {item}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </motion.nav>
    );
};

export default Navbar;
