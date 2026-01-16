import React, { useEffect } from 'react';
import { useGame } from '../hooks/useGame';
import PixelCard from '../components/PixelCard';
import PixelButton from '../components/PixelButton';
import BossAvatar from '../components/BossAvatar';
import OptionButton from '../components/OptionButton';

const GameScreen = ({ userId, onEnd }) => {
    const {
        questions,
        currentQuestion,
        currentIndex,
        totalQuestions,
        loading,
        finished,
        score,
        handleAnswer,
        submitting
    } = useGame(userId, import.meta.env.VITE_QUESTION_COUNT || 5);

    useEffect(() => {
        if (finished) {
            onEnd(score);
        }
    }, [finished, score, onEnd]);

    if (loading) {
        return (
            <PixelCard className="loading-state" style={{ textAlign: 'center' }}>
                <h2>LOADING...</h2>
                <div className="spinner">■ ■ ■</div>
            </PixelCard>
        );
    }

    if (!currentQuestion) {
        return (
            <PixelCard>
                <h2>ERROR LOADING LEVEL</h2>
                <PixelButton onClick={() => window.location.reload()}>RETRY</PixelButton>
            </PixelCard>
        );
    }

    // Generate seed based on question ID to ensure consistent boss per question
    const bossSeed = `boss-${currentQuestion.id || currentIndex}`;

    return (
        <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', padding: '0 1rem' }}>
                <span>LVL: {currentIndex + 1}/{totalQuestions}</span>
                <span>SCORE: {score}</span>
            </div>

            <PixelCard>
                <BossAvatar seed={bossSeed} />

                <div className="question-text" style={{
                    marginBottom: '2rem',
                    textAlign: 'center',
                    minHeight: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <h3>{currentQuestion.title}</h3>
                </div>

                <div className="options-grid" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {/* Assuming options are sent as an array [Op1, Op2, Op3, Op4] or object. 
              MOCK structure has options array. 
              We map them to A, B, C, D */}
                    {currentQuestion.options.map((opt, idx) => {
                        const label = String.fromCharCode(65 + idx); // A, B, C...
                        return (
                            <OptionButton
                                key={idx}
                                label={label}
                                value={opt}
                                onClick={() => handleAnswer(label)} // Passing 'A', 'B' etc matches the answer key in MOCK
                                disabled={submitting}
                            />
                        );
                    })}
                </div>
            </PixelCard>
        </div>
    );
};

export default GameScreen;
