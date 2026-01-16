import React from 'react';
import PixelButton from './PixelButton';

const OptionButton = ({ label, value, onClick, disabled }) => {
    return (
        <PixelButton
            variant="secondary"
            onClick={() => onClick(value)}
            disabled={disabled}
            className="option-btn"
        >
            <span style={{ color: 'var(--accent)', marginRight: '10px' }}>{label}:</span>
            {value}
        </PixelButton>
    );
};

export default OptionButton;
