import { useState, useRef } from 'react';
import LaughingEmoji from './LaughingEmoji.jsx';
import CoolEmoji from './CoolEmoji.jsx';

const DIFFICULTY_LIMITS = {
  Easy: 450,   // Must react faster than 450ms
  Medium: 300, // Must react faster than 300ms
  Hard: 200,   // Must react faster than 200ms
};

const PASS_QUOTES = [
  "Did you drink 10 espressos?! ⚡",
  "Okay, calm down Barry Allen! 🏃‍♂️💨",
  "Your reflexes are terrifyingly fast! 🤖",
  "Ninja status: UNLOCKED. 🥷"
];

const FAIL_EARLY_QUOTES = [
  "Too eager! It wasn't even green yet! 🤡",
  "Patience, young grasshopper... NOT! 🦗",
  "Bro jumped the gun so hard you left the stadium. 🔫",
  "MUAHAHA! You fell for it! 😂"
];

const FAIL_SLOW_QUOTES = [
  "Did you fall asleep? 😴",
  "A sloth just beat your high score. 🦥",
  "My grandma clicks faster than that! 👵",
  "Loading your reflexes... 99%... Error! 🐌"
];

export default function ClickNLaughAnimation() {
  // States: 'menu' | 'idle' | 'waiting' | 'ready' | 'passed' | 'failed'
  const [gameState, setGameState] = useState('menu');
  const [difficulty, setDifficulty] = useState('Medium');
  const [reactionTime, setReactionTime] = useState(null);
  const [quote, setQuote] = useState('');
  const [failReason, setFailReason] = useState(''); // 'early' or 'slow'

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Synthesized funny "Ha-Ha-Ha" laugh using Web Audio API (no external audio file needed!)
  const playFunnyLaugh = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = // Descending goofy laugh pitches

      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth'; // Cartoony/comedic tone
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.14);

        gain.gain.setValueAtTime(0.15, ctx.currentTime + index * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.14 + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + index * 0.14);
        osc.stop(ctx.currentTime + index * 0.14 + 0.13);
      });
    } catch (e) {
      console.log("Audio blocked by browser policy until interaction.");
    }
  };

  const getRandomQuote = (list) => list[Math.floor(Math.random() * list.length)];

  const selectDifficulty = (level) => {
    setDifficulty(level);
    setGameState('idle');
  };

  const startWaiting = () => {
    setGameState('waiting');
    const randomDelay = Math.floor(Math.random() * 3000) + 1500; // 1.5s to 4.5s

    timerRef.current = setTimeout(() => {
      setGameState('ready');
      startTimeRef.current = Date.now();
    }, randomDelay);
  };

  const handleBoxClick = () => {
    if (gameState === 'idle') {
      startWaiting();
    } else if (gameState === 'waiting') {
      // Clicked too early!
      clearTimeout(timerRef.current);
      setFailReason('early');
      setQuote(getRandomQuote(FAIL_EARLY_QUOTES));
      setGameState('failed');
      playFunnyLaugh();
    } else if (gameState === 'ready') {
      // Valid click - check speed against difficulty
      const timeTaken = Date.now() - startTimeRef.current;
      setReactionTime(timeTaken);

      if (timeTaken <= DIFFICULTY_LIMITS[difficulty]) {
        setQuote(getRandomQuote(PASS_QUOTES));
        setGameState('passed');
      } else {
        setFailReason('slow');
        setQuote(getRandomQuote(FAIL_SLOW_QUOTES));
        setGameState('failed');
        playFunnyLaugh();
      }
    } else if (gameState === 'passed' || gameState === 'failed') {
      // Click box again to retry immediately
      startWaiting();
    }
  };

  const goBack = () => {
    clearTimeout(timerRef.current);
    setGameState('menu');
    setReactionTime(null);
  };

  return (
    <div className="game-container">
      {gameState === 'menu' ? (
        <div className="menu-screen fade-in">
          <h1 className="title">Select your level</h1>
          <div className="button-group">
            {Object.keys(DIFFICULTY_LIMITS).map((level) => (
              <button
                key={level}
                className="gold-btn"
                onClick={() => selectDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="play-screen fade-in">
          <p className="level-badge">
            Level: {difficulty} (Target: &lt;{DIFFICULTY_LIMITS[difficulty]}ms)
          </p>

          {/* Main Interactive Reaction Box */}
          <div
            className={`reaction-box ${gameState}`}
            onClick={handleBoxClick}
          >
            {gameState === 'idle' && (
              <span className="box-text">Click to start</span>
            )}

            {gameState === 'waiting' && (
              <span className="box-text pulse-text">Wait for green...</span>
            )}

            {gameState === 'ready' && (
              <span className="box-text pop-text">CLICK NOW!</span>
            )}

            {gameState === 'passed' && (
              <div className="result-content bounce-in">
                <div>
                  <CoolEmoji />
                </div>
                <h2>PASSED! ({reactionTime} ms)</h2>
                <p className="funny-quote">"{quote}"</p>
                <span className="retry-hint">Click box to play again</span>
              </div>
            )}

            {gameState === 'failed' && (
              <div className="result-content shake-hard">
                <div>
                  <LaughingEmoji />
                </div>
                <h2>
                  {failReason === 'early'
                    ? 'TOO EARLY!'
                    : `TOO SLOW! (${reactionTime} ms)`}
                </h2>
                <p className="funny-quote">"{quote}"</p>
                <span className="retry-hint">Click box to redeem yourself</span>
              </div>
            )}
          </div>

          <button className="gold-btn back-btn" onClick={goBack}>
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}
