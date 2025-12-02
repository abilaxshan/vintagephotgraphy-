import React, { useEffect, useState } from 'react';

const Shutter = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
        // Start opening animation after a short delay
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 500);

        // Hide component after animation completes
        const hideTimer = setTimeout(() => {
            setIsHidden(true);
        }, 2500);

        return () => {
            clearTimeout(timer);
            clearTimeout(hideTimer);
        };
    }, []);

    if (isHidden) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999,
            pointerEvents: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            {/* Top Shutter Blade */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '50%',
                backgroundColor: '#111',
                transform: isOpen ? 'translateY(-100%)' : 'translateY(0)',
                transition: 'transform 1.5s cubic-bezier(0.7, 0, 0.3, 1)',
                borderBottom: '2px solid #333'
            }}></div>

            {/* Bottom Shutter Blade */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '50%',
                backgroundColor: '#111',
                transform: isOpen ? 'translateY(100%)' : 'translateY(0)',
                transition: 'transform 1.5s cubic-bezier(0.7, 0, 0.3, 1)',
                borderTop: '2px solid #333'
            }}></div>

            {/* Optional: Aperture/Iris effect could be added here for more complexity, 
          but sliding doors is a classic shutter feel. */}
        </div>
    );
};

export default Shutter;
