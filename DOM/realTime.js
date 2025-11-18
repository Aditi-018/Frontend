// realTimeTableFilter.js
// Real-time, case-insensitive filter for a students table using input event

const searchInput = document.getElementById('searchInput');
const studentsTable = document.getElementById('studentsTable');
const tableBody = studentsTable.querySelector('tbody');
const noResultsMessage = document.getElementById('noResults');

searchInput.addEventListener('input', onSearchInput);

function onSearchInput() {
  const query = searchInput.value.trim().toLowerCase();
  let anyVisible = false;

  Array.from(tableBody.rows).forEach(row => {
    // Combine cells' text to search across Name, Branch, CGPA
    const rowText = Array.from(row.cells).map(cell => cell.textContent.toLowerCase()).join(' ');
    const matches = rowText.includes(query);
    row.style.display = matches ? '' : 'none';
    if (matches) anyVisible = true;
  });

  noResultsMessage.style.display = anyVisible ? 'none' : 'block';
}
