const WORDS = [
    "time", "people", "year", "day", "way", "thing", "man", "world",
  "life", "hand", "part", "child", "eye", "woman", "place", "work",
  "week", "case", "point", "government", "company", "number", "group",
  "problem", "fact", "be", "have", "do", "say", "get", "make",
  "go", "know", "take", "see", "come", "think", "look", "want",
  "give", "use", "find", "tell", "ask", "work", "seem", "feel",
  "try", "leave", "call", "good", "new", "first", "last", "long",
  "great", "little", "own", "other", "old", "right", "big", "high",
  "different", "small", "large", "next", "early", "young", "important",
  "few", "public", "bad", "same", "able"
];

const generateParagraph = (wordCount = 50) => {
  let result = [];

  for (let i = 0; i < wordCount; i++) {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    result.push(WORDS[randomIndex]);
  }

  return result.join(" ");
};

export default generateParagraph;