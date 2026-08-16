/* trackInfo.js
   Single source of truth for the 4 official GCGO categories used across
   the quiz and results pages. Keeping this in one file means both pages
   read the SAME labels/feedback, instead of copy-pasting text twice. */

const TRACK_INFO = {
  education: {
    label: "Education",
    feedback: "You're energized by helping others learn and grow — teaching, mentoring, and expanding access to education.",
    nextStep: "Look into ALCHE peer tutoring, the Global Young Founders program, or a mentorship initiative near you."
  },
  health: {
    label: "Health",
    feedback: "You care about people's wellbeing — access to healthcare, outreach, and community health support.",
    nextStep: "Consider volunteering at a local clinic or joining a health-awareness student initiative."
  },
  climate: {
    label: "Climate Change",
    feedback: "You're drawn to protecting the environment — sustainability, conservation, and climate action.",
    nextStep: "Get involved with a cleanup initiative or environmental club, like Clean Shores Mauritius."
  },
  "women-empowerment": {
    label: "Women Empowerment",
    feedback: "You care about equity and lifting others up — mentorship, leadership, and closing gender gaps.",
    nextStep: "Explore mentorship circles or leadership programs supporting young women in your community."
  }
};
