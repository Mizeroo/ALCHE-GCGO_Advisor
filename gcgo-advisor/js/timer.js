/* timer.js
   Countdown timer using setInterval/clearInterval, as required by the brief.
   When time runs out, it calls whatever "onTimeout" function was given to it —
   main-quiz.js uses this to lock the quiz and auto-submit results. */

let timeRemaining = 2 * 60; // 2 minutes, in seconds
let timerInterval = null;

const timerLabel = document.getElementById("timerLabel");
const timerPill = document.getElementById("timerPill");
const lockedBanner = document.getElementById("lockedBanner");

// Turns a raw number of seconds into "MM:SS" for display
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

// onTimeout: a function passed in from main-quiz.js, run once time hits 0
function startTimer(onTimeout) {
  timeRemaining = 2 * 60;
  timerLabel.textContent = formatTime(timeRemaining);
  timerPill.classList.remove("timer-warning");

  clearInterval(timerInterval); // stop any old timer before starting a new one

  timerInterval = setInterval(() => {
    timeRemaining--;
    timerLabel.textContent = formatTime(timeRemaining);

    // Visual warning once under 30 seconds left
    if (timeRemaining <= 30) {
      timerPill.classList.add("timer-warning");
    }

    if (timeRemaining <= 0) {
      stopTimer();
      onTimeout(); // hand control back to main-quiz.js to lock + submit
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}
