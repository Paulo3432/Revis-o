/*
perfil-interativo/
├── index.html
├── style.css
└── script.js

*/
const btn = document.getElementById('toggle-btn');
const extra = document.getElementById('extra-info');

btn.addEventListener('click', () => {
  extra.classList.toggle('hidden');
  
  if (extra.classList.contains('hidden')) {
    btn.textContent = 'Mostrar Mais';
  } else {
    btn.textContent = 'Mostrar Menos';
  }
});
