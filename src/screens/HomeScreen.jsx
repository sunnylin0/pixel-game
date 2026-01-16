import React, { useState } from 'react';
import PixelCard from '../components/PixelCard';
import PixelButton from '../components/PixelButton';

const HomeScreen = ({ onStart }) => {
    const [id, setId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id.trim()) {
            onStart(id.trim());
        }
    };

    return (
        <PixelCard style={{ textAlign: 'center' }}>
            <h1 style={{ color: 'var(--primary)', textShadow: '4px 4px 0 #000', marginBottom: '2rem' }}>
                PIXEL<br />ADVENTURE
            </h1>
            <p style={{ marginBottom: '2rem', lineHeight: '1.5' }}>
                ENTER YOUR ID TO START<br />
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>SAVE YOUR PROGRESS</span>
            </p>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '2rem' }}>
                    <input
                        type="text"
                        placeholder="PLAYER ID"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        autoFocus
                        style={{ width: '100%', textAlign: 'center' }}
                    />
                </div>
                <PixelButton type="submit" variant="primary" disabled={!id.trim()}>
                    INSERT COIN
                </PixelButton>
            </form>
        </PixelCard>
    );
};

export default HomeScreen;
