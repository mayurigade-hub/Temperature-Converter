/**
 * Temperature Converter App
 * Handles navigation and temperature conversions
 */

document.addEventListener('DOMContentLoaded', () => {
  const views = document.querySelectorAll('.view');
  const navCards = document.querySelectorAll('.nav-card');
  const backButtons = document.querySelectorAll('.back-btn');

  /* ---------- Navigation ---------- */
  function switchView(targetId) {
    views.forEach(view => view.classList.remove('active'));
    document.getElementById(targetId).classList.add('active');
  }

  navCards.forEach(card => {
    card.addEventListener('click', () => {
      switchView(card.dataset.target);
    });
  });

  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.target);
    });
  });

  /* ---------- Celsius Converter ---------- */
  const inputC = document.getElementById('input-celsius');
  const outCtoF = document.getElementById('output-c-to-f');
  const outCtoK = document.getElementById('output-c-to-k');

  inputC.addEventListener('input', () => {
    const val = inputC.value;
    if (val === '') {
      outCtoF.textContent = '--';
      outCtoK.textContent = '--';
      return;
    }

    const c = parseFloat(val);
    outCtoF.textContent = `${((c * 9) / 5 + 32).toFixed(2)} °F`;
    outCtoK.textContent = `${(c + 273.15).toFixed(2)} K`;
  });

  /* ---------- Fahrenheit Converter ---------- */
  const inputF = document.getElementById('input-fahrenheit');
  const outFtoC = document.getElementById('output-f-to-c');
  const outFtoK = document.getElementById('output-f-to-k');

  inputF.addEventListener('input', () => {
    const val = inputF.value;
    if (val === '') {
      outFtoC.textContent = '--';
      outFtoK.textContent = '--';
      return;
    }

    const f = parseFloat(val);
    outFtoC.textContent = `${(((f - 32) * 5) / 9).toFixed(2)} °C`;
    outFtoK.textContent = `${(((f - 32) * 5) / 9 + 273.15).toFixed(2)} K`;
  });

  /* ---------- Kelvin Converter ---------- */
  const inputK = document.getElementById('input-kelvin');
  const outKtoC = document.getElementById('output-k-to-c');
  const outKtoF = document.getElementById('output-k-to-f');

  inputK.addEventListener('input', () => {
    const val = inputK.value;
    if (val === '') {
      outKtoC.textContent = '--';
      outKtoF.textContent = '--';
      return;
    }

    const k = parseFloat(val);
    outKtoC.textContent = `${(k - 273.15).toFixed(2)} °C`;
    outKtoF.textContent = `${(((k - 273.15) * 9) / 5 + 32).toFixed(2)} °F`;
  });
});
