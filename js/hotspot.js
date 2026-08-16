/* hotspot.js
   Renders an image-based "click a region" question — one of our two
   required interactive media types. Each hotspot is a small circle
   positioned at fixed (x%, y%) coordinates over a background graphic.
   Clicking one records that track, same as clicking a normal option button. */

// Each hotspot's position (as a % of the image, so it stays lined up
// even if the image is resized on smaller screens) and which track it maps to.
const HOTSPOT_POINTS = [
  { x: 22, y: 30, track: "education", label: "Education" },
  { x: 75, y: 25, track: "health", label: "Health" },
  { x: 25, y: 75, track: "climate", label: "Climate" },
  { x: 75, y: 72, track: "women-empowerment", label: "Women Empowerment" }
];

// container = the DOM element to build the hotspot question inside
// onSelect  = a function to call with the chosen track, e.g. onSelect("health")
function renderHotspotQuestion(container, onSelect) {
  const wrap = document.createElement("div");
  wrap.classList.add("hotspot-image");

  HOTSPOT_POINTS.forEach(point => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.add("hotspot-point");
    dot.style.left = point.x + "%"; // position using the % coordinates above
    dot.style.top = point.y + "%";
    dot.title = point.label; // shows as a tooltip on hover
    dot.textContent = point.label.charAt(0); // just the first letter inside the dot

    dot.addEventListener("click", () => {
      onSelect(point.track);
    });

    wrap.appendChild(dot);
  });

  container.appendChild(wrap);
}
