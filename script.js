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
  "Chuck Norris doesn’t need dark mode. Darkness hides from Chuck Norris.",
  "Chuck Norris can clap with one hand.",
  "Chuck Norris knows Victoria’s secret.",
  "Chuck Norris can light a fire by rubbing two ice cubes together.",
  "Chuck Norris can do a wheelie on a unicycle.",
  "Chuck Norris can kill two stones with one bird.",
  "Chuck Norris can speak braille.",
  "Chuck Norris can drown a fish.",
  "Chuck Norris can squeeze orange juice out of a lemon.",
  "Chuck Norris can win tic-tac-toe in one move.",
  "Chuck Norris doesn’t wear a watch. He decides what time it is.",
  "Chuck Norris can slam a laptop shut on your Wi‑Fi signal.",
  "Chuck Norris doesn’t browse the web. The web waits to be noticed.",
  "Chuck Norris beat a wall at tennis.",
  "Chuck Norris can fold fitted sheets perfectly. With attitude.",
  "Chuck Norris can reboot your router by staring at it.",
  "When Chuck Norris enters a room, he doesn’t turn the lights on. He turns the dark off.",
  "Chuck Norris can alphabetize M&M’s.",
  "Chuck Norris can shut a revolving door.",
  "Chuck Norris can text from a calculator.",
  "Chuck Norris once threw a grenade and killed 50 people. Then it exploded.",
  "Chuck Norris can make onions cry.",
  "Chuck Norris can download the internet.",
  "Chuck Norris can parallel park a train.",
  "Chuck Norris can sneeze with his eyes open and the sun closes instead.",
  "Chuck Norris doesn’t miss the bus. The bus misses Chuck Norris.",
  "Chuck Norris can beat Minecraft in creative mode.",
  "Chuck Norris can reboot Windows with a glare.",
  "Chuck Norris can delete browser history from the future.",
  "Chuck Norris can win rock-paper-scissors with just rock. Every time.",
  "Chuck Norris can microwave ice cream without melting it.",
  "Chuck Norris can make a screenshot of your thoughts.",
  "Chuck Norris once solved a Rubik’s Cube by telling it to behave.",
  "Chuck Norris doesn’t need cloud storage. The cloud stores things for him out of fear.",
  "Chuck Norris can unmute himself in Zoom with pure intimidation.",
  "Chuck Norris can skip YouTube ads in real life.",
  "Chuck Norris can get a perfect cable plug orientation on the first try.",
  "Chuck Norris can log into a website before creating an account.",
  "Chuck Norris can make autocorrect apologize.",
  "Chuck Norris can finish an IKEA build with one screw left and no regret.",
  "Chuck Norris can open a jar by looking at the lid disrespectfully.",
  "Chuck Norris can beat captcha by blinking.",
  "Chuck Norris can make Bluetooth connect instantly.",
  "Chuck Norris can make a boomerang afraid to come back.",
  "Chuck Norris can freeze water with a heated argument.",
  "Chuck Norris can fold a map back the right way.",
  "Chuck Norris can outrun a loading bar.",
  "Chuck Norris can win Monopoly in under 10 minutes.",
  "Chuck Norris can sharpen a bowling ball.",
  "Chuck Norris can tune a piano without touching it.",
  "Chuck Norris can speed-read an audiobook.",
  "Chuck Norris can beat a chess computer in checkers.",
  "Chuck Norris can recharge a battery by threatening it.",
  "Chuck Norris can make a whisper go viral.",
  "Chuck Norris can split the bill with a roundhouse kick.",
  "Chuck Norris can pause live television. With eye contact.",
  "Chuck Norris can solve a maze by walking straight through the walls.",
  "Chuck Norris can open childproof caps as a child.",
  "Chuck Norris can make a mirror blink first.",
  "Chuck Norris can erase pencil with pen.",
  "Chuck Norris can win a staring contest with the sun and get sunscreen from it after.",
  "Chuck Norris can make coffee nervous.",
  "Chuck Norris can catch Wi‑Fi with a butterfly net.",
  "Chuck Norris can make spam email unsubscribe from him.",
  "Chuck Norris can beat a lie detector by telling the truth harder.",
  "Chuck Norris can make a PDF editable by intimidation alone.",
  "Chuck Norris can close tabs in your brain.",
  "Chuck Norris can make a brick laugh.",
  "Chuck Norris can untangle Christmas lights in one pull.",
  "Chuck Norris can get the last Pringle out without tilting the can.",
  "Chuck Norris can solve buffering with violence.",
  "Chuck Norris can whistle in all caps.",
  "Chuck Norris can get rich from free trials.",
  "Chuck Norris can use a touchscreen with boxing gloves.",
  "Chuck Norris can print wirelessly without swearing.",
  "Chuck Norris can make an elevator arrive before pressing the button.",
  "Chuck Norris can season cast iron by glaring at it.",
  "Chuck Norris can make a typo feel ashamed.",
  "Chuck Norris can defeat a boss fight during the cutscene.",
  "Chuck Norris can unlock a phone with the wrong fingerprint.",
  "Chuck Norris can get toothpaste back in the tube.",
  "Chuck Norris can make socks stop disappearing in the laundry.",
  "Chuck Norris can get a straight answer from customer support.",
  "Chuck Norris can make rain check the forecast first.",
  "Chuck Norris can do Ctrl+Alt+Del on a bad day.",
  "Chuck Norris can make a Monday apologize.",
  "Chuck Norris can complete a loading screen by walking past it.",
  "Chuck Norris can beat Siri at voice recognition.",
  "Chuck Norris can make low battery charge itself out of panic."
];

const jokeBox = document.getElementById('jokeBox');
const newJokeBtn = document.getElementById('newJokeBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');

function pickJoke() {
  const current = jokeBox.textContent;
  let next = current;

  while (next === current && jokes.length > 1) {
    next = jokes[Math.floor(Math.random() * jokes.length)];
  }

  jokeBox.textContent = next;
}

function flashButton(button, text, fallback) {
  button.textContent = text;
  setTimeout(() => {
    button.textContent = fallback;
  }, 1200);
}

async function copyJoke() {
  const text = jokeBox.textContent;
  try {
    await navigator.clipboard.writeText(text);
    flashButton(copyBtn, 'Copied', 'Copy joke');
  } catch {
    flashButton(copyBtn, 'Copy failed', 'Copy joke');
  }
}

async function shareJoke() {
  const text = jokeBox.textContent;
  const shareData = {
    title: 'Chuck Norris Joke Machine',
    text,
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      flashButton(shareBtn, 'Shared', 'Share joke');
      return;
    }

    await navigator.clipboard.writeText(`${text} — ${window.location.href}`);
    flashButton(shareBtn, 'Link copied', 'Share joke');
  } catch {
    flashButton(shareBtn, 'Share failed', 'Share joke');
  }
}

newJokeBtn.addEventListener('click', pickJoke);
copyBtn.addEventListener('click', copyJoke);
shareBtn.addEventListener('click', shareJoke);
