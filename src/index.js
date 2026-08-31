import './css/style.css';
import './js/app.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW зарегистрирован:', reg))
      .catch(err => console.error('Ошибка SW:', err));
  });
}
