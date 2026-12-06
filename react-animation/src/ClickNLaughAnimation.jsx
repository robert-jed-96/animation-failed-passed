import { useState, useRef, useEffect } from "react";
import LaughingEmoji from './LaughingEmoji.jsx';
import CoolEmoji from './CoolEmoji.jsx';

// Difficulty settings: wait time range (ms) and max allowed reaction time (ms)
const LEVELS = {
  Easy: { minWait: 1500, maxWait: 3000, maxReact: 1000, multiplier: 1 },
  Medium: { minWait: 1500, maxWait: 4000, maxReact: 550, multiplier: 2 },
  Hard: { minWait: 1000, maxWait: 5000, maxReact: 320, multiplier: 3 },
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

export default function ReactionGame() {
  // Game states: 'menu' | 'idle' | 'waiting' | 'ready' | 'passed' | 'failed'
  const [gameState, setGameState] = useState("menu");
  const [difficulty, setDifficulty] = useState(null);
  const [score, setScore] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [reactionTime, setReactionTime] = useState(null);
  const [quote, setQuote] = useState("");
  const [failReason, setFailReason] = useState("");

  const timerRef = useRef(null);
  const startTimeRef = useRef(0);

  // Synthesize a playful "Ha-ha-ha!" laugh using Web Audio API
  const playLaughSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = // Descending goofy laugh pitches

      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.14);

        gain.gain.setValueAtTime(0.25, ctx.currentTime + index * 0.14);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + index * 0.14 + 0.12
        );

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.14);
        osc.stop(ctx.currentTime + index * 0.14 + 0.13);
      });
    } catch (e) {
      console.log("Audio blocked by browser until user interacts.");
    }
  };

  const getRandomQuote = (list) => list[Math.floor(Math.random() * list.length)];

  const selectLevel = (levelName) => {
    setDifficulty(levelName);
    setScore(0);
    setFinalScore(0);
    setGameState("idle");
  };

  const startRound = () => {
    setGameState("waiting");
    setReactionTime(null);
    const { minWait, maxWait } = LEVELS[difficulty];
    const randomDelay = Math.floor(Math.random() * (maxWait - minWait + 1)) + minWait;

    timerRef.current = setTimeout(() => {
      setGameState("ready");
      startTimeRef.current = performance.now();
    }, randomDelay);
  };

  const triggerGameOver = (reason, quoteList) => {
    setFinalScore(score); // Save streak score to display on Game Over
    setScore(0); // Reset active score to 0
    setFailReason(reason);
    setQuote(getRandomQuote(quoteList));
    setGameState("failed");
    playLaughSound();
  };

  const handleBoxClick = () => {
    if (gameState === "idle") {
      startRound();
    } else if (gameState === "waiting") {
      clearTimeout(timerRef.current);
      triggerGameOver("TOO EARLY!", FAIL_EARLY_QUOTES);
    } else if (gameState === "ready") {
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      const { maxReact, multiplier } = LEVELS[difficulty];
      setReactionTime(elapsed);

      if (elapsed <= maxReact) {
        const earnedPoints = Math.max(10, Math.round((maxReact - elapsed) * 0.5 * multiplier));
        setScore((prev) => prev + earnedPoints);
        setQuote(getRandomQuote(PASS_QUOTES));
        setGameState("passed");
      } else {
        triggerGameOver(`TOO SLOW! (Limit: ${maxReact}ms)`, FAIL_SLOW_QUOTES);
      }
    } else if (gameState === "passed" || gameState === "failed") {
      startRound();
    }
  };

  const handleGoBack = () => {
    clearTimeout(timerRef.current);
    setScore(0);
    setFinalScore(0);
    setGameState("menu");
    setDifficulty(null);
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="game-container">
      {/* Top Score & Difficulty HUD */}
      {gameState !== "menu" && (
        <div className="hud">
          <span>Level: <strong>{difficulty}</strong></span>
          <span>Score: <strong className="score-badge">{score} pts</strong></span>
        </div>
      )}

      {/* SCREEN 1: Difficulty Selection */}
      {gameState === "menu" ? (
        <div className="menu-screen fade-in">
          <h1 className="title">Select your level</h1>
          <div className="button-stack">
            {Object.keys(LEVELS).map((lvl) => (
              <button
                key={lvl}
                className="glow-btn"
                onClick={() => selectLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* SCREENS 2, 3, 4 & RESULTS */
        <div className="play-screen fade-in">
          <div
            className={`reaction-box state-${gameState}`}
            onClick={handleBoxClick}
          >
            {gameState === "idle" && (
              <p className="box-text">Click to start</p>
            )}

            {gameState === "waiting" && (
              <p className="box-text pulse-text">Wait for green...</p>
            )}

            {gameState === "ready" && (
              <p className="box-text pop-text">CLICK NOW!</p>
            )}

            {gameState === "passed" && (
              <div className="result-content bounce-in">
                <span>
                  <CoolEmoji />
                </span>
                <h2>PASSED! ({reactionTime} ms)</h2>
                <p className="quote">"{quote}"</p>
                <span className="sub-hint">Click box to continue</span>
              </div>
            )}

            {gameState === "failed" && (
              <div className="result-content shake-in">
                <span>
                  <LaughingEmoji />
                </span>
                <h2>{failReason}</h2>
                <div className="total-score-pill">
                  Total score: <strong>{finalScore} pts</strong>
                </div>
                {reactionTime && <p className="time-sub">Your time: {reactionTime} ms</p>}
                <p className="quote">"{quote}"</p>
                <span className="sub-hint">Click box to play again</span>
              </div>
            )}
          </div>

          <button className="glow-btn go-back-btn" onClick={handleGoBack}>
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}
