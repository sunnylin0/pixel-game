import React from 'react';

const PixelCard = ({ children, className = '', style = {} }) => {
    return (
        <div
            className={`pixel-card ${className}`}
            style={{
                border: '4px solid var(--border-color)',
                boxShadow: '8px 8px 0px rgba(0,0,0,0.5)',
                padding: '2rem',
                background: 'rgba(30, 30, 63, 0.9)',
                maxWidth: '600px',
                width: '100%',
                margin: '0 auto',
                ...style
            }}
        >
            {children}
        </div>
    );
};

export default PixelCard;
