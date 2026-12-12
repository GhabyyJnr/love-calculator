const loveForm = document.getElementById("loveForm");
const yourNameInput = document.getElementById("yourName");
const partnerNameInput = document.getElementById("partnerName");
const scoreDisplay = document.getElementById("score");
const resultBox = document.getElementById("result");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const tryAgainButton = document.getElementById("tryAgain");

// A repeatable playful score: the same two names produce the same result.
function getLoveScore(firstName, secondName) {
  const names = [firstName.trim().toLowerCase(), secondName.trim().toLowerCase()]
    .sort()
    .join("❤️");

  let hash = 0;
  for (let i = 0; i < names.length; i++) {
    hash = (hash * 31 + names.charCodeAt(i)) % 1000003;
  }

  return 50 + (hash % 51); // A fun score from 50% to 100%.
}

function getLoveMessage(score) {
  if (score >= 90) {
    return ["A Beautiful Connection! 💍", "Your names make a lovely match. Keep caring, listening, and supporting each other."];
  }
  if (score >= 75) {
    return ["Strong Romantic Vibes! 🥰", "There are lovely vibes here. Keep building trust and making happy memories together."];
  }
  if (score >= 60) {
    return ["There May Be a Spark! 💗", "Every good connection grows through kindness, honesty, and understanding."];
  }
  return ["Keep Building Your Connection! ❤️", "A number cannot define a relationship. Friendship, respect, and communication matter most."];
}

loveForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = yourNameInput.value.trim();
  const secondName = partnerNameInput.value.trim();

  if (!firstName || !secondName) {
    alert("Please enter both names.");
    return;
  }

  if (firstName.toLowerCase() === secondName.toLowerCase()) {
    alert("Please enter two different names.");
    return;
  }

  const score = getLoveScore(firstName, secondName);
  const [title, message] = getLoveMessage(score);

  scoreDisplay.textContent = `${score}%`;
  resultTitle.textContent = title;
  resultMessage.textContent = `${firstName} + ${secondName}: ${message}`;
  resultBox.hidden = false;
  resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

tryAgainButton.addEventListener("click", function () {
  loveForm.reset();
  scoreDisplay.textContent = "?%";
  resultBox.hidden = true;
  yourNameInput.focus();
});
