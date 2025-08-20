document.querySelectorAll('.fruit').forEach(fruit => {
  fruit.addEventListener('click', () => {
    const text = fruit.getAttribute('data-quote');
    document.getElementById('popup-text').innerText = text;
    document.getElementById('popup').style.display = 'flex';
  });
});

function closePopup() {
  document.getElementById('popup').style.display = 'none';
}