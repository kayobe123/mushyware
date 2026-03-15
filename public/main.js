function toggleExplainer() {
  const el = document.getElementById('explainer');
  el.classList.toggle('visible');
  const btn = document.querySelector('.wut-btn');
  btn.textContent = el.classList.contains('visible') ? 'got it.' : 'wut?';
}
