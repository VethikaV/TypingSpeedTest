import { useEffect, useState, useRef } from "react";

/* =========================
   🌱 WORD BANK
========================= */
const WORDS = [
  "time", "people", "work", "life", "world", "focus", "learn", "build",
  "change", "grow", "future", "energy", "effort", "practice", "skill",
  "success", "balance", "challenge", "experience", "journey"
];

const TEST_DURATION = 60;

/* =========================
   🔹 RANDOM GENERATORS
========================= */
const randomWord = () =>
  WORDS[Math.floor(Math.random() * WORDS.length)];

const generateWordArray = (count = 30) =>
  Array.from({ length: count }, randomWord);

const generateSentence = () => {
  const length = Math.floor(Math.random() * 6) + 5;
  let sentence = Array.from({ length }, randomWord).join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
};

const generateParagraph = () =>
  Array.from({ length: 3 }, generateSentence).join(". ") + ".";

const generateText = (level) => {
  if (level === "beginner") return generateWordArray();
  if (level === "intermediate") return generateSentence();
  return generateParagraph();
};

/* =========================
   ⌨️ COMPONENT
========================= */
function TypingTest({ level, onBack }) {
  const [text, setText] = useState(() => generateText(level));
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const [started, setStarted] = useState(false);

  // Beginner-specific state
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [wordStatus, setWordStatus] = useState([]); // correct | wrong

  const totalTyped = useRef(0);
  const totalCorrect = useRef(0);

  /* =========================
     ⏱ TIMER
  ========================= */
  useEffect(() => {
    if (!started || timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, timeLeft]);

  /* =========================
     ⌨️ INPUT HANDLER
  ========================= */
  const handleChange = (e) => {
    if (!started) setStarted(true);
    const value = e.target.value;

    /* 🟢 BEGINNER MODE (WORD BASED) */
    if (level === "beginner") {
      setInput(value);

      if (value.endsWith(" ")) {
        const typedWord = value.trim();
        const correctWord = text[currentWordIndex];

        totalTyped.current += typedWord.length;
        totalCorrect.current +=
          typedWord === correctWord ? correctWord.length : 0;

        setWordStatus((prev) => [
          ...prev,
          typedWord === correctWord ? "correct" : "wrong"
        ]);

        setCurrentWordIndex((i) => i + 1);
        setInput("");
      }

      // regenerate when done
      if (currentWordIndex === text.length - 1) {
        setText(generateText(level));
        setCurrentWordIndex(0);
        setWordStatus([]);
        setInput("");
      }

      return;
    }

    /* 🔵 INTERMEDIATE / PRO (CHAR BASED) */
    if (value.length > input.length) {
      const typedChar = value[value.length - 1];
      const expectedChar = text[input.length];

      totalTyped.current++;
      if (typedChar === expectedChar) {
        totalCorrect.current++;
      }
    }

    setInput(value);

    if (value === text) {
      setText(generateText(level));
      setInput("");
    }
  };

  /* =========================
     🎨 TEXT RENDERING
  ========================= */

  // 🟢 Beginner → word boxes
  const renderBeginnerWords = () =>
    text.map((word, index) => {
      let className = "word-box";

      if (index < currentWordIndex) {
        className +=
          wordStatus[index] === "correct" ? " correct" : " wrong";
      }

      if (index === currentWordIndex) className += " active";

      return (
        <span key={index} className={className}>
          {word}
        </span>
      );
    });

  // 🔵 Others → character highlight
  const renderCharText = () =>
    text.split("").map((char, index) => {
      let className = "";

      if (index < input.length) {
        className = input[index] === char ? "correct" : "wrong";
      } else if (index === input.length) {
        className = "active";
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });

  /* =========================
     ⚡ STATS
  ========================= */
  const wpm = () => {
    const elapsed = TEST_DURATION - timeLeft;
    if (elapsed === 0) return 0;
    return Math.round((totalCorrect.current / 5 / elapsed) * 60);
  };

  const accuracy = () => {
    if (totalTyped.current === 0) return 0;
    return Math.round(
      (totalCorrect.current / totalTyped.current) * 100
    );
  };

  /* =========================
     🔁 RESET
  ========================= */
  const resetTest = () => {
    setText(generateText(level));
    setInput("");
    setTimeLeft(TEST_DURATION);
    setStarted(false);
    setCurrentWordIndex(0);
    setWordStatus([]);
    totalTyped.current = 0;
    totalCorrect.current = 0;
  };

  return (
    <div className="typing-container">
      {onBack && (
        <button className="back-btn" onClick={onBack}>
          ← Change Level
        </button>
      )}

      <h1 className="title">⌨️ Typing Speed Test</h1>
      <p className="level">LEVEL: {level.toUpperCase()}</p>

      <div className={`text-box ${level === "beginner" ? "word-mode" : ""}`}>
        {level === "beginner" ? renderBeginnerWords() : renderCharText()}
      </div>

      <input
        className="typing-input"
        value={input}
        onChange={handleChange}
        disabled={timeLeft === 0}
        placeholder="Start typing..."
        autoFocus
      />

      <div className="stats">
        <div>⏱ {timeLeft}s</div>
        <div>⚡ WPM: {wpm()}</div>
        <div>🎯 Accuracy: {accuracy()}%</div>
      </div>

      {timeLeft === 0 && (
        <h2 className="done">🏁 Test Completed</h2>
      )}

      <button className="restart-btn" onClick={resetTest}>
        Restart
      </button>
    </div>
  );
}

export default TypingTest;
