/* audioControls.js
   Wires custom play / pause / replay buttons to a real <audio> element —
   our second required interactive media type. No default browser audio
   controls are used; every button here calls a JS method on the audio itself. */

// audioEl = the <audio> element on the page
// Finds the 3 buttons by ID and connects each to a real audio method.
function setupAudioControls(audioEl) {
  const playBtn = document.getElementById("audioPlayBtn");
  const pauseBtn = document.getElementById("audioPauseBtn");
  const replayBtn = document.getElementById("audioReplayBtn");

  playBtn.addEventListener("click", () => {
    audioEl.play(); // built-in method that starts/resumes playback
  });

  pauseBtn.addEventListener("click", () => {
    audioEl.pause(); // built-in method that pauses without resetting position
  });

  replayBtn.addEventListener("click", () => {
    audioEl.currentTime = 0; // jump back to the start
    audioEl.play();
  });
}
