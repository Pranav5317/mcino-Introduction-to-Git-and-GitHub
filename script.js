const input = document.getElementById('recommendationInput');
const addButton = document.getElementById('addRecommendationBtn');
const list = document.getElementById('recommendationList');

function addRecommendation() {
  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement('p');
  item.className = 'recommendation';
  item.textContent = `"${text}"`;
  list.appendChild(item);

  alert('Thank you for leaving a recommendation!');
  input.value = '';
  input.focus();
}

addButton.addEventListener('click', addRecommendation);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addRecommendation();
  }
});
