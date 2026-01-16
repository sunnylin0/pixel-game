import React from 'react';

const PixelButton = ({ children, onClick, disabled, className = '', variant = 'primary' }) => {
    const getColors = () => {
        switch (variant) {
            case 'secondary': return { bg: 'var(--bg-dark)', color: 'var(--text-main)' };
            case 'accent': return { bg: 'var(--accent)', color: '#000' };
            case 'success': return { bg: 'var(--success)', color: '#000' };
            default: return { bg: 'var(--primary)', color: '#fff' }; // primary
        }
    };

    const { bg, color } = getColors();

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={className}
            style={{
                backgroundColor: bg,
                color: color,
                opacity: disabled ? 0.6 : 1,
                width: '100%',
                marginBottom: '1rem',
                cursor: disabled ? 'not-allowed' : 'pointer',
                fontSize: '1rem' // ensure font size is decent
            }}
        >
            {children}
        </button>
    );
};

export default PixelButton;
