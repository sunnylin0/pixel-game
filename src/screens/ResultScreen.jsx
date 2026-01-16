import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import PixelCard from '../components/PixelCard';
import PixelButton from '../components/PixelButton';

const ResultScreen = ({ score, onRetry }) => {
    const passThreshold = import.meta.env.VITE_PASS_THRESHOLD || 3;
    const passed = score >= passThreshold;

    useEffect(() => {
        if (passed) {
            const duration = 3 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            }, 250);

            return () => clearInterval(interval);
        }
    }, [passed]);

    return (
        <PixelCard style={{ textAlign: 'center' }}>
            <h1 style={{
                fontSize: '3rem',
                color: passed ? 'var(--success)' : 'var(--error)',
                textShadow: '4px 4px 0 #000',
                marginBottom: '2rem'
            }}>
                {passed ? 'YOU WIN!' : 'GAME OVER'}
            </h1>

            <div style={{ marginBottom: '3rem' }}>
                <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>FINAL SCORE</p>
                <div style={{ fontSize: '4rem', color: 'var(--accent)' }}>{score}</div>
                <p style={{ color: 'var(--text-muted)' }}>
                    {passed ? 'GREAT JOB, HERO!' : 'TRY AGAIN?'}
                </p>
            </div>

            <PixelButton onClick={onRetry} variant={passed ? 'success' : 'primary'}>
                {passed ? 'PLAY AGAIN' : 'CONTINUE (RETRY)'}
            </PixelButton>
        </PixelCard>
    );
};

export default ResultScreen;
