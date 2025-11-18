// mouseLogger.js
// Tracks mouse movement inside a 400x400 box and logs clientX/clientY.
// On double-click inside the box, drops a red dot at the click position.

const mouseBox = document.getElementById('mouseBox');
const coordsDisplay = document.getElementById('coords');

// Show live clientX/clientY on mousemove inside the box
mouseBox.addEventListener('mousemove', (event) => {
  // clientX and clientY are viewport coordinates
  coordsDisplay.textContent = `clientX: ${event.clientX}  clientY: ${event.clientY}`;
});

// Drop a red dot at the double-click position (relative to the box)
mouseBox.addEventListener('dblclick', (event) => {
  // offsetX/offsetY give position relative to the element (mouseBox)
  const x = event.offsetX;
  const y = event.offsetY;

  const dot = document.createElement('div');
  dot.className = 'dot';
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  mouseBox.appendChild(dot);

  // Optional: keep dots for visual history. To auto-remove after N seconds:
  // setTimeout(() => dot.remove(), 5000);
});
