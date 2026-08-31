/**
 * Элементы интерфейса для управления состояниями
 */
const container = document.getElementById('container');
const retryBtn = document.getElementById('retry-btn');

const titleEl = document.getElementById('title');
const descriptionEl = document.getElementById('description');
const avatarEl = document.getElementById('avatar');

// URL локального бэкенд-репозитория
const BACKEND_URL = 'http://localhost:7070/api/data';

/**
 * Функция загрузки данных с сервера и переключения состояний интерфейса
 */
async function loadData() {
  // Устанавливаем режим загрузки (активирует CSS-скелетон)
  container.className = 'state-loading';

  try {
    const response = await fetch(BACKEND_URL);

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const data = await response.json();

    // Наполняем интерфейс пришедшими данными
    titleEl.textContent = data.title || 'Без названия';
    descriptionEl.textContent = data.description || 'Описание отсутствует';

    if (data.avatar) {
      avatarEl.src = data.avatar;
      avatarEl.style.display = 'block';
    } else {
      avatarEl.style.display = 'none';
    }

    // Переключаем интерфейс в режим успешного отображения данных
    container.className = 'state-success';
  } catch (error) {
    console.error('Не удалось загрузить данные:', error);
    
    // Переключаем интерфейс в режим ошибки (офлайн / сервер недоступен)
    container.className = 'state-error';
  }
}

/**
 * Инициализация обработчиков событий и первый запуск
 */
if (retryBtn) {
  retryBtn.addEventListener('click', loadData);
}

// Запускаем загрузку данных сразу при инициализации скрипта
loadData();
