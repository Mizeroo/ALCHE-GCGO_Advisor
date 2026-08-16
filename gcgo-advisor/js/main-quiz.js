/* main-quiz.js
   Renders each question, records answers, and calculates the final score.
   Includes a "streak multiplier": picking the same category twice in a
   row is worth double points — this is the dynamic scoring bonus
   required by the brief. */

const quizCard = document.getElementById("quizCard");
const questionCount = document.getElementById("questionCount");
const progressFill = document.getElementById("progressFill");

let currentQuestionIndex = 0;
let trackTally = {};      // e.g. { education: 3, health: 1 }
let lastTrack = null;     // the track picked on the previous question
let streakCount = 0;      // how many times in a row the same track was picked
let quizLocked = false;   // true once the timer runs out or quiz is submitted

function startQuiz() {
  // The quiz requires a student to have filled in the Landing page form first.
  const student = JSON.parse(localStorage.getItem("gcgoStudent") || "null");
  if (!student) {
    window.location.href = "index.html";
    return;
  }

  currentQuestionIndex = 0;
  trackTally = {};
  lastTrack = null;
  streakCount = 0;
  quizLocked = false;

  startTimer(handleTimeout); // from timer.js — runs handleTimeout() when time hits 0
  showQuestion();
}

function showQuestion() {
  const current = questions[currentQuestionIndex];

  questionCount.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  quizCard.innerHTML = `<h2 class="question-text">${current.question}</h2>`;

  if (current.type === "hotspot") {
    renderHotspotQuestion(quizCard, recordAnswer); // from hotspot.js
  } else if (current.type === "audio") {
    renderAudioQuestion(current);
  } else {
    renderTextOptions(current.answer);
  }
}

// Builds the normal 4-button answer list, reused by both "text" and "audio" questions
function renderTextOptions(answerList) {
  const optionsWrap = document.createElement("div");
  optionsWrap.classList.add("options");

  answerList.forEach(answer => {
    const button = document.createElement("button");
    button.classList.add("option");
    button.textContent = answer.text;
    button.dataset.track = answer.track;
    button.addEventListener("click", () => recordAnswer(answer.track));
    optionsWrap.appendChild(button);
  });

  quizCard.appendChild(optionsWrap);
}

// Builds the <audio> element + custom play/pause/replay controls, then the answer options
function renderAudioQuestion(current) {
  const audioWrap = document.createElement("div");
  audioWrap.classList.add("audio-wrap");
  audioWrap.innerHTML = `
    <audio id="questionAudio" src="assets/audio/question-audio.mp3"></audio>
    <div class="audio-controls">
      <button type="button" id="audioPlayBtn" class="audio-btn">&#9654; Play</button>
      <button type="button" id="audioPauseBtn" class="audio-btn">&#10074;&#10074; Pause</button>
      <button type="button" id="audioReplayBtn" class="audio-btn">&#8635; Replay</button>
    </div>
  `;
  quizCard.appendChild(audioWrap);

  const audioEl = document.getElementById("questionAudio");
  setupAudioControls(audioEl); // from audioControls.js

  renderTextOptions(current.answer);
}

// Called whenever an answer is chosen, regardless of question type
function recordAnswer(track) {
  if (quizLocked) return; // ignore clicks after time runs out

  // --- Streak multiplier logic ---
  // Picking the same track as the previous question earns bonus points.
  if (track === lastTrack) {
    streakCount++;
  } else {
    streakCount = 1;
  }
  lastTrack = track;

  const points = streakCount >= 2 ? 2 : 1; // streak of 2+ = double points
  trackTally[track] = (trackTally[track] || 0) + points;

  // Disable every button/hotspot so this question can't be answered twice
  document.querySelectorAll(".option, .hotspot-point").forEach(el => {
    el.disabled = true;
  });

  setTimeout(() => {
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
      showQuestion();
    } else {
      finishQuiz();
    }
  }, 400);
}

// Runs when the timer reaches 0 — locks the quiz and submits whatever was answered
function handleTimeout() {
  if (quizLocked) return;
  quizLocked = true;

  lockedBanner.textContent = "Time's up! Your quiz has been submitted automatically.";
  lockedBanner.style.display = "block";

  document.querySelectorAll(".option, .hotspot-point").forEach(el => {
    el.disabled = true;
  });

  finishQuiz();
}

// Calculates the top category, saves the results, then goes to the Results page
function finishQuiz() {
  quizLocked = true;
  stopTimer();

  let topTrack = null;
  let topCount = 0;
  for (const track in trackTally) {
    if (trackTally[track] > topCount) {
      topCount = trackTally[track];
      topTrack = track;
    }
  }

  const student = JSON.parse(localStorage.getItem("gcgoStudent") || "null");

  const results = {
    studentName: student ? student.name : "Student",
    trackTally: trackTally,
    topTrack: topTrack
  };

  localStorage.setItem("gcgoResults", JSON.stringify(results));
  window.location.href = "results.html";
}

document.addEventListener("DOMContentLoaded", startQuiz);
