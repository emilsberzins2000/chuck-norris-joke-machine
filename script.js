const jokes = [
  "Chuck Norris counted to infinity. Twice.",
  "Chuck Norris can hear sign language.",
  "Death once had a near-Chuck Norris experience.",
  "Chuck Norris can divide by zero.",
  "When Chuck Norris does push-ups, he pushes the Earth down.",
  "Chuck Norris beat the sun in a staring contest.",
  "Chuck Norris can slam a revolving door.",
  "The dinosaurs looked at Chuck Norris the wrong way once. You know what happened next.",
  "Chuck Norris can win a game of Connect Four in three moves.",
  "Chuck Norris doesn’t do software updates. Software updates itself out of respect.",
  "Chuck Norris can delete the Recycle Bin.",
  "When bugs see Chuck Norris debugging, they fix themselves.",
  "Chuck Norris can strangle you with a cordless phone.",
  "Chuck Norris can unscramble an egg.",
  "Chuck Norris doesn’t need dark mode. Darkness hides from Chuck Norris."
];

const jokeBox = document.getElementById('jokeBox');
const newJokeBtn = document.getElementById('newJokeBtn');
const copyBtn = document.getElementById('copyBtn');

function pickJoke() {
  const current = jokeBox.textContent;
  let next = current;

  while (next === current && jokes.length > 1) {
    next = jokes[Math.floor(Math.random() * jokes.length)];
  }

  jokeBox.textContent = next;
}

async function copyJoke() {
  const text = jokeBox.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Copied';
    setTimeout(() => {
      copyBtn.textContent = 'Copy joke';
    }, 1200);
  } catch {
    copyBtn.textContent = 'Copy failed';
    setTimeout(() => {
      copyBtn.textContent = 'Copy joke';
    }, 1200);
  }
}

newJokeBtn.addEventListener('click', pickJoke);
copyBtn.addEventListener('click', copyJoke);
