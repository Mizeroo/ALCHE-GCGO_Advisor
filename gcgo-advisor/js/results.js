/* results.js
   Reads the quiz results saved by main-quiz.js, shows the personalized
   feedback, and draws a bar chart on <canvas> — one bar per category,
   height based on that category's score. Same fillRect pattern used
   in our canvas practice, just driven by real data instead of random numbers. */

function loadResults() {
  const results = JSON.parse(localStorage.getItem("gcgoResults") || "null");

  // If someone opens results.html without finishing the quiz, send them back
  if (!results) {
    window.location.href = "index.html";
    return;
  }

  renderFeedback(results);
  drawBarChart(results.trackTally);
}

function renderFeedback(results) {
  const info = TRACK_INFO[results.topTrack]; // from trackInfo.js

  document.getElementById("resultGreeting").textContent = `Nice work, ${results.studentName}!`;
  document.getElementById("resultTrack").textContent = `Your GCGO category: ${info.label}`;
  document.getElementById("resultFeedback").textContent = info.feedback;
  document.getElementById("resultNextStep").textContent = info.nextStep;
}

function drawBarChart(trackTally) {
  const canvas = document.getElementById("resultsCanvas");
  const c = canvas.getContext("2d");

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  // Fixed order so the 4 bars always appear in the same place
  const trackKeys = ["education", "health", "climate", "women-empowerment"];
  const barColors = ["#0E6B57", "#E2A63B", "#4C8C6F", "#C97E3A"];

  const chartHeight = canvas.height - 50; // leave room at the bottom for labels
  const barWidth = 50;
  const gap = 70;
  const maxScore = Math.max(1, ...trackKeys.map(key => trackTally[key] || 0));

  let progress = 0; // grows from 0 to 1, used to animate the bars rising

  function draw() {
    c.clearRect(0, 0, canvas.width, canvas.height);

    trackKeys.forEach((key, i) => {
      const score = trackTally[key] || 0;
      const targetHeight = (score / maxScore) * chartHeight;
      const currentHeight = targetHeight * progress; // grows as progress increases

      const x = i * (barWidth + gap) + gap;
      const y = chartHeight - currentHeight;

      // The bar itself
      c.fillStyle = barColors[i];
      c.fillRect(x, y, barWidth, currentHeight);

      // The score number above the bar
      c.fillStyle = "#2B2B2B";
      c.font = "13px sans-serif";
      c.textAlign = "center";
      c.fillText(score, x + barWidth / 2, y - 8);

      // The category label under the bar
      c.fillText(TRACK_INFO[key].label, x + barWidth / 2, chartHeight + 20);
    });

    if (progress < 1) {
      progress += 0.04; // controls how fast the bars grow in
      requestAnimationFrame(draw);
    }
  }

  draw();
}

document.addEventListener("DOMContentLoaded", loadResults);
