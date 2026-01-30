import { useState } from "react";
import "./App.css";

import LevelSelect from "./Components/LevelSelect";
import TypingTest from "./Components/TypingTest";

function App() {
  // null → show level selection
  // "beginner" | "intermediate" | "pro" → start test
  const [level, setLevel] = useState(null);

  const handleLevelSelect = (selectedLevel) => {
    setLevel(selectedLevel);
  };

  const handleBack = () => {
    setLevel(null);
  };

  return (
    <div className="app">
      {!level ? (
        <LevelSelect onSelect={handleLevelSelect} />
      ) : (
        <TypingTest level={level} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
