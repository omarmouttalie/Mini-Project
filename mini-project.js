const competence = {
  C1: 'Maquettage',
  C2: 'HTML/CSS',
  C3: 'JS',
  C4: 'SQL',
  C5: 'AccèsBDD',
  C6: 'PHP',
  C7: 'CMS',
  C8: 'FrameworkJS'
};

const entries = Object.entries(competence);
let score = 0;
let attempts = 0;
const maxAttempts = 5;
let askedQuestions = [];

while (attempts < maxAttempts && askedQuestions.length < entries.length) {
  // Pick a random question that hasn't been asked yet
  let index;
  do {
    index = Math.floor(Math.random() * entries.length);
  } while (askedQuestions.includes(index));

  askedQuestions.push(index);
  const [code, label] = entries[index];

  // Ask the question
  let answer = window.prompt(`Quel est le code pour "${label}" ? (ex: C1, C2...)`);

  if (answer === code) {
    alert("✅ Correct!");
    score++;
  } else {
    alert(`❌ Incorrect. La bonne réponse était ${code}`);
  }

  attempts++;
}

alert(`🎯 Fin du quiz!\nScore final: ${score}/${attempts}`);
