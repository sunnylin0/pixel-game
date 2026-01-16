import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import GameScreen from './screens/GameScreen';
import ResultScreen from './screens/ResultScreen';

function App() {
  const [screen, setScreen] = useState('HOME'); // HOME, GAME, RESULT
  const [userId, setUserId] = useState('');
  const [score, setScore] = useState(0);

  const startGame = (id) => {
    setUserId(id);
    setScreen('GAME');
  };

  const endGame = (finalScore) => {
    setScore(finalScore);
    setScreen('RESULT');
  };

  const retryGame = () => {
    setScreen('HOME');
    setScore(0);
  };

  return (
    <div className="app-container" style={{ textAlign: 'center', padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      {screen === 'HOME' && <HomeScreen onStart={startGame} />}
      {screen === 'GAME' && <GameScreen userId={userId} onEnd={endGame} />}
      {screen === 'RESULT' && <ResultScreen score={score} onRetry={retryGame} />}
    </div>
  );
}

export default App;
