function LevelSelect({ onSelect }) {
  return (
    <div className="level-container">
      <h1 className="title">Choose Your Level</h1>

      <div className="level-cards">
        <div className="level-card beginner" onClick={() => onSelect("beginner")}>
          <h2>🟢 Beginner</h2>
          <p>Type one word at a time</p>
        </div>

        <div className="level-card intermediate" onClick={() => onSelect("intermediate")}>
          <h2>🟡 Intermediate</h2>
          <p>Type full sentences</p>
        </div>

        <div className="level-card pro" onClick={() => onSelect("pro")}>
          <h2>🔴 Pro</h2>
          <p>Paragraphs with punctuation</p>
        </div>
      </div>
    </div>
  );
}

export default LevelSelect;
