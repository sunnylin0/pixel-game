import { useState, useEffect } from 'react';
import { fetchQuestions, submitResult } from '../api/gameService';

export const useGame = (userId, questionCount = 5, passThreshold = 3) => {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(true);
    const [finished, setFinished] = useState(false);
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const loadGame = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchQuestions(questionCount);
                setQuestions(data);
            } catch (err) {
                setError('Failed to load questions. Please try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            loadGame();
        }
    }, [userId, questionCount]);

    const handleAnswer = async (selectedOption) => {
        const currentQ = questions[currentIndex];
        const isCorrect = selectedOption === currentQ.answer;

        let newScore = score;
        if (isCorrect) {
            newScore = score + 1;
            setScore(newScore);
        }

        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // Game Over
            await finishGame(newScore);
        }
    };

    const finishGame = async (finalScore) => {
        setSubmitting(true);
        try {
            const resultData = {
                id: userId,
                score: finalScore,
                passed: finalScore >= passThreshold
            };
            await submitResult(resultData);
            setFinished(true);
        } catch (err) {
            console.error('Submission failed', err);
            // Even if submission fails, show result? Or show error?
            // For now, allow showing result but maybe warn user.
            setFinished(true);
        } finally {
            setSubmitting(false);
        }
    };

    return {
        questions,
        currentQuestion: questions[currentIndex],
        currentIndex,
        totalQuestions: questions.length,
        score,
        loading,
        finished,
        error,
        submitting,
        handleAnswer
    };
};
