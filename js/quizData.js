/* quizData.js
   8 questions covering the 4 official GCGO categories (from trackInfo.js):
   education, health, climate, women-empowerment.
   Question 3 is type "hotspot" (click an image region).
   Question 7 is type "audio" (listen, then answer). */

const questions = [
  {
    type: "text",
    question: "Which activity sounds most interesting to you?",
    answer: [
      { text: "Mentoring a younger student", track: "education" },
      { text: "Volunteering at a health clinic", track: "health" },
      { text: "Organizing a tree-planting day", track: "climate" },
      { text: "Supporting a girls' mentorship circle", track: "women-empowerment" }
    ]
  },
  {
    type: "text",
    question: "Pick a problem you'd want to solve:",
    answer: [
      { text: "Access to quality education", track: "education" },
      { text: "Access to affordable healthcare", track: "health" },
      { text: "Rising temperatures and extreme weather", track: "climate" },
      { text: "Gender gaps in leadership roles", track: "women-empowerment" }
    ]
  },
  {
    type: "hotspot",
    question: "Click the icon that matches what excites you most."
    // hotspot.js provides the 4 clickable points and their tracks
  },
  {
    type: "text",
    question: "Which weekend activity would you choose?",
    answer: [
      { text: "Tutoring a neighbor's kid", track: "education" },
      { text: "Volunteering at a health drive", track: "health" },
      { text: "Cleaning up a local park or beach", track: "climate" },
      { text: "Attending a women-in-leadership talk", track: "women-empowerment" }
    ]
  },
  {
    type: "text",
    question: "What kind of headline would make you stop scrolling?",
    answer: [
      { text: "Scholarship fund helps 100 students", track: "education" },
      { text: "New community health clinic opens", track: "health" },
      { text: "Climate resilience fund launches", track: "climate" },
      { text: "Girls' coding bootcamp graduates first cohort", track: "women-empowerment" }
    ]
  },
  {
    type: "text",
    question: "Which subject did you enjoy most in school?",
    answer: [
      { text: "Teaching or tutoring peers", track: "education" },
      { text: "Biology or health science", track: "health" },
      { text: "Environmental science or geography", track: "climate" },
      { text: "Social studies or gender studies", track: "women-empowerment" }
    ]
  },
  {
    type: "audio",
    question: "Listen to the prompt, then choose your answer.",
    answer: [
      { text: "Building a school library", track: "education" },
      { text: "A mobile health clinic", track: "health" },
      { text: "A clean water and climate project", track: "climate" },
      { text: "A women's entrepreneurship fund", track: "women-empowerment" }
    ]
  },
  {
    type: "text",
    question: "Which of these excites you most?",
    answer: [
      { text: "Running a peer tutoring program", track: "education" },
      { text: "Organizing a free health clinic", track: "health" },
      { text: "Leading a climate awareness campaign", track: "climate" },
      { text: "Mentoring young women in your community", track: "women-empowerment" }
    ]
  }
];
