# GCGO Advisor

An interactive quiz web app that connects ALCHE students to a Global Citizenship & Goals (GCGO) category: Education, Health, Climate Change, or Women Empowerment, based on a short quiz about their interests.

Built for the ALCHE BSc (Hons) Software Engineering Frontend Web Development summative assessment.

## Live site

[Add your GitHub Pages link here once deployed]

## Author

Laetitia Mizero
l.mizero@alustudent.com
[GitHub](https://github.com/Mizeroo) · [LinkedIn](https://www.linkedin.com/in/laetitia-mizero-2a04aa28b)

## Features

- **Landing page** with a real time validated form (name, institutional email, student ID, phone number), using custom regex patterns and inline error messages instead of browser alert popups.
- **8 question quiz** mixing plain text questions, one image hotspot question (click a region to answer), and one audio question (custom play, pause, and replay controls on a real `<audio>` element).
- **Countdown timer** (3 minutes) built with `setInterval`/`clearInterval`. When time runs out, the quiz locks and auto submits whatever was answered.
- **Scoring engine** that tallies answers by category, with a streak multiplier: picking the same category on consecutive questions doubles the points for that pick.
- **Results page** with personalized feedback and a dynamic bar chart drawn on HTML5 Canvas (no external charting library), scaled to the student's actual scores.
- **Contact page** with the same real time regex validation pattern as the Landing page.

## Tech stack

Plain HTML5, CSS3, and vanilla JavaScript (ES6+). No frameworks, no external JS libraries, no CSS frameworks. Canvas rendering uses the native 2D context only.

## Project structure

```
gcgo-advisor/
├── index.html          Landing page (validated form)
├── quiz.html            Quiz page (8 questions, timer, scoring)
├── results.html         Results page (feedback + Canvas chart)
├── contact.html          Contact & feedback page
├── css/
│   ├── variables.css     Shared color, font, and spacing variables
│   ├── base.css          Shared navbar, footer, card, and button styles
│   ├── landing.css       Landing page specific styles
│   ├── quiz.css           Quiz page specific styles
│   ├── results.css        Results page specific styles
│   └── contact.css        Contact page specific styles
├── js/
│   ├── validation.js      Shared regex patterns + validateField()
│   ├── landing.js         Landing page form logic
│   ├── trackInfo.js       The 4 GCGO categories: labels, feedback, next steps
│   ├── quizData.js        The 8 quiz questions
│   ├── timer.js           Countdown timer with timeout callback
│   ├── hotspot.js         Image hotspot question renderer
│   ├── audioControls.js   Custom audio play/pause/replay controls
│   ├── main-quiz.js       Quiz engine: rendering, scoring, streak logic
│   ├── results.js         Reads results, renders feedback + Canvas chart
│   └── contact.js         Contact page form logic
└── assets/
    └── audio/
        └── question-audio.mp3   Audio for the audio question (add your own file)
```

## Running locally

No build step or install required. Clone the repository and open `index.html` in a browser, or serve the folder with a simple local server (recommended, since some browsers restrict local file access for scripts):

```bash
# from inside the project folder
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## How the pages connect

The four pages are linked through the browser's `localStorage`, not just navigation links:

1. **Landing** validates the form, then saves the student's details under the key `gcgoStudent`.
2. **Quiz** reads `gcgoStudent` on load (redirecting back to Landing if missing), runs the quiz, then saves the final scores under `gcgoResults`.
3. **Results** reads `gcgoResults` on load (redirecting back to Landing if missing) and renders the feedback and chart from that data.
4. **Contact** is standalone and does not read or write either key.

## Notes on AI assistance

This project was built with substantial assistance from Claude (Anthropic). Full disclosure of what was AI generated versus student written, along with source attributions for fonts and media, is documented in `Sources_and_Attribution.pdf` included in this repository, as required by the assessment brief.
