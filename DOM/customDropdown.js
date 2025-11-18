// customDropdown.js
// Custom dropdown implementation without <select>.
// Uses capturing phase on document click to close when clicking outside.

const dropdown = document.getElementById('countryDropdown');
const dropdownButton = document.getElementById('dropdownButton');
const dropdownOptions = document.getElementById('dropdownOptions');

// Toggle dropdown on button click
dropdownButton.addEventListener('click', (e) => {
  e.stopPropagation(); // avoid immediate capture closing
  dropdown.classList.toggle('open');
});

// Handle option click (event delegation inside options container)
dropdownOptions.addEventListener('click', (e) => {
  const option = e.target.closest('.option');
  if (!option) return;
  dropdownButton.textContent = option.textContent;
  dropdown.classList.remove('open');
});

// Use capturing phase to detect clicks outside and close the dropdown.
// Capturing ensures this runs before other bubble-phase listeners.
document.addEventListener('click', (e) => {
  // If click target is NOT inside our dropdown, close it
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
  }
}, true); // third param true => capturing phase
