let collected = [];
const correctCode = "1227"

function goTo(id) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

function reveal(el, val) {
  if (!el.classList.contains("solved")) {
    el.classList.add("solved");
    el.querySelector(".hidden").style.display = "block";
    collected.push(val);
  }
}

let wrongAttempts = 0;

function checkCode() {
  const input = document.getElementById("code").value;

  // Require ALL 4 essays
  if (solvedEssays.length < 4) {
    alert("You haven't fully understood all the clues yet 🌸");
    return;
  }

  if (input === "1227") {
    clearInterval(timerInterval);
    goTo("fake");
  } else {
    wrongAttempts++;

    if (wrongAttempts === 1) {
      alert("Something feels off. Re-read the words.");
    } else if (wrongAttempts === 2) {
      alert("You're close… but the order matters.");
    } else {
      goTo("wrongEnding");
    }
  }
}




// Music toggle
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
let playing = false;

btn.onclick = () => {
  playing ? music.pause() : music.play();
  playing = !playing;
};
let solvedEssays = [];

const essays = {
  1: {
    title: "The Lavender Note",
    text: `
    The first detail is always the hardest to notice.
    Not because it is hidden,
    but because it feels obvious once you see it.

    Every case starts somewhere.
    Count beginnings, not endings.
    `
    // Answer: 1
  },

  2: {
    title: "The Violet Petal",
    text: `
    Balance exists between two extremes.
    Violet is not blue.
    Violet is not red.
    It survives in between.

    How many sides does balance need?
    `
    // Answer: 2
  },

  3: {
    title: "The Old Photograph",
    text: `
    Some memories repeat themselves.
    Not because they want to —
    but because they matter.

    Look again.
    The answer doesn’t change.
    `
    // Answer: 2
  },

  4: {
    title: "The Final Bloom",
    text: `
    Seven days make a week.
    Seven notes make a scale.
    Seven moments were needed
    before this felt real.

    Some numbers don’t need hiding.
    `
    // Answer: 7
  }
};

function openEssay(num) {
  document.getElementById("essayTitle").innerText = essays[num].title;
  document.getElementById("essayText").innerText = essays[num].text;
  document.getElementById("essayModal").style.display = "flex";
  window.currentEssay = num;
}

function closeEssay() {
  if (!solvedEssays.includes(window.currentEssay)) {
    solvedEssays.push(window.currentEssay);
  }
  document.getElementById("essayModal").style.display = "none";
}
let timeLeft = 180; // 3 minutes
let timerInterval;
let caseStartTime;

function startCase() {
  caseStartTime = Date.now();
  goTo("scene");
  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      goTo("timeout");
    }
  }, 1000);
}

function updateTimer() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  document.getElementById("time").innerText = `${minutes}:${seconds}`;
}
function generateLetter() {
  const totalTime = Math.floor((Date.now() - caseStartTime) / 1000);
  let message = "";

  if (totalTime < 60) {
    message = "You solved it so fast — like you already knew the answer.";
  } else if (totalTime < 180) {
    message = "You took your time, carefully thinking through every detail.";
  } else {
    message = "You didn’t rush. You stayed, and that matters more.";
  }

  document.getElementById("dynamicLetter").innerText = message;
}

