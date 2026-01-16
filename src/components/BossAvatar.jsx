import React, { useMemo } from 'react';

const BossAvatar = ({ seed, size = 150 }) => {
    // Memoize URL to prevent flickering if re-rendered with same seed
    const avatarUrl = useMemo(() => {
        return `https://api.dicebear.com/9.x/pixel-art/svg?seed=${seed}&scale=100&backgroundType=solid&backgroundColor=b6e3f4`;
    }, [seed]);

    return (
        <div
            className="boss-avatar"
            style={{
                width: `${size}px`,
                height: `${size}px`,
                margin: '0 auto 1.5rem',
                border: '4px solid var(--border-color)',
                boxShadow: '4px 4px 0px rgba(0,0,0,0.5)',
                background: '#fff',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <img
                src={avatarUrl}
                alt="Boss Avatar"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
        </div>
    );
};

export default BossAvatar;
