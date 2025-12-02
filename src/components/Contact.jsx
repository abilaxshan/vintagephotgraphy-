import React from 'react';

const Contact = () => {
    return (
        <section id="contact" style={{
            padding: 'var(--spacing-xl) 0',
            borderTop: '1px solid var(--color-border)'
        }}>
            <div className="container" style={{ maxWidth: '600px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{
                        color: 'var(--color-text)',
                        fontSize: '3rem',
                        marginBottom: '1rem'
                    }}>
                        Get in Touch
                    </h2>
                    <p style={{
                        color: 'var(--color-accent)',
                        fontFamily: 'var(--font-hand)',
                        fontSize: '2rem'
                    }}>
                        Let's create something beautiful together.
                    </p>
                </div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ position: 'relative' }}>
                        <input type="text" placeholder="Your Name" style={{
                            width: '100%',
                            padding: '1rem 0',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                        }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--color-accent)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <input type="email" placeholder="Email Address" style={{
                            width: '100%',
                            padding: '1rem 0',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                        }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--color-accent)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <textarea rows="4" placeholder="Tell me about your vision..." style={{
                            width: '100%',
                            padding: '1rem 0',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.1rem',
                            outline: 'none',
                            resize: 'vertical',
                            transition: 'border-color 0.3s ease'
                        }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--color-accent)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                        ></textarea>
                    </div>

                    <button type="submit" className="btn" style={{
                        marginTop: '2rem',
                        width: '100%',
                        textAlign: 'center'
                    }}>
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
