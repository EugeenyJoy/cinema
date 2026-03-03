// ===== ДАННЫЕ ФИЛЬМОВ =====
const movies = [
  {
    id: 1,
    title: 'Последний Рассвет',
    genre: 'Фантастика',
    year: 2025,
    duration: '2ч 15мин',
    desc: 'Когда солнце начинает угасать, один учёный отправляется в путешествие сквозь пространство, чтобы найти новый свет для человечества.',
    img: 'img/movie-1.png',
    sessions: [
      { time: '10:00', price: 280 },
      { time: '13:30', price: 350 },
      { time: '17:00', price: 350 },
      { time: '20:30', price: 400 },
      { time: '23:00', price: 320 }
    ]
  },
  {
    id: 2,
    title: 'Тишина Между Нами',
    genre: 'Драма',
    year: 2025,
    duration: '1ч 50мин',
    desc: 'Двое незнакомцев оказываются заперты в лифте на 12 часов. История о словах, которые мы боимся произнести.',
    img: 'img/movie-2.png',
    sessions: [
      { time: '11:00', price: 300 },
      { time: '14:00', price: 350 },
      { time: '18:30', price: 380 },
      { time: '21:00', price: 400 }
    ]
  },
  {
    id: 3,
    title: 'Код Серафима',
    genre: 'Триллер',
    year: 2025,
    duration: '2ч 05мин',
    desc: 'Хакер обнаруживает в сети искусственный разум, который знает будущее. Но каждое предсказание имеет свою цену.',
    img: 'img/movie-3.png',
    sessions: [
      { time: '10:30', price: 280 },
      { time: '15:00', price: 350 },
      { time: '19:00', price: 380 },
      { time: '22:30', price: 350 }
    ]
  },
  {
    id: 4,
    title: 'Зимний Сад',
    genre: 'Мелодрама',
    year: 2025,
    duration: '1ч 45мин',
    desc: 'Старый садовник и девочка, потерявшая родителей. История о том, что даже зимой можно вырастить что-то живое.',
    img: 'img/movie-4.png',
    sessions: [
      { time: '10:00', price: 250 },
      { time: '13:00', price: 300 },
      { time: '16:00', price: 300 },
      { time: '19:30', price: 350 }
    ]
  },
  {
    id: 5,
    title: 'Периметр',
    genre: 'Боевик',
    year: 2025,
    duration: '2ч 10мин',
    desc: 'Группа спасателей должна эвакуировать город за 6 часов до удара. Один из них знает, что выхода нет.',
    img: 'img/movie-5.jpg',
    sessions: [
      { time: '11:30', price: 320 },
      { time: '14:30', price: 350 },
      { time: '18:00', price: 400 },
      { time: '21:30', price: 400 },
      { time: '23:45', price: 300 }
    ]
  },
  {
    id: 6,
    title: 'Лунная Пыль',
    genre: 'Анимация',
    year: 2025,
    duration: '1ч 35мин',
    desc: 'Маленький лунный кролик отправляется на Землю, чтобы найти потерянную звезду. Волшебная история для всей семьи.',
    img: 'img/movie-6.png',
    sessions: [
      { time: '10:00', price: 250 },
      { time: '12:30', price: 280 },
      { time: '15:00', price: 300 },
      { time: '17:30', price: 300 }
    ]
  },
  {
    id: 7,
    title: 'Ржавый Рыцарь',
    genre: 'Комедия',
    year: 2025,
    duration: '1ч 55мин',
    desc: 'Средневековый рыцарь случайно попадает в современный мегаполис. Ему нужно найти дракона. Дракон оказался таксистом.',
    img: 'img/movie-7.jpg',
    sessions: [
      { time: '11:00', price: 280 },
      { time: '14:00', price: 320 },
      { time: '17:00', price: 350 },
      { time: '20:00', price: 380 }
    ]
  },
  {
    id: 8,
    title: 'Глубже Чёрного',
    genre: 'Ужасы',
    year: 2025,
    duration: '2ч 00мин',
    desc: 'Исследователи спускаются в пещеру, из которой никто не возвращался. Темнота внизу — живая.',
    img: 'img/movie-8.png',
    sessions: [
      { time: '18:00', price: 380 },
      { time: '21:00', price: 400 },
      { time: '23:30', price: 350 }
    ]
  }
];

// ===== СОСТОЯНИЕ =====
let currentSlide = 0;
let selectedMovie = null;
let selectedSession = null;
let selectedSeats = [];

// Схема зала: 8 рядов по 12 мест
// 0 = свободно, 1 = занято, 2 = VIP
function generateHall() {
  const hall = [];
  for (let row = 0; row < 8; row++) {
    const seats = [];
    for (let col = 0; col < 12; col++) {
      if (row >= 6) {
        // Последние 2 ряда — VIP
        seats.push(Math.random() < 0.2 ? 1 : 2);
      } else {
        seats.push(Math.random() < 0.2 ? 1 : 0);
      }
    }
    hall.push(seats);
  }
  return hall;
}

let hallData = [];

// ===== КАРУСЕЛЬ =====
function renderHeroSlider() {
  const slider = document.getElementById('heroSlider');
  const dots = document.getElementById('heroDots');

  // Берём первые 4 фильма для карусели
  const featured = movies.slice(0, 4);

  slider.innerHTML = featured.map(movie => `
    <div class="hero__slide">
      <div class="hero__slide-bg" style="background-image: url('${movie.img}')"></div>
      <div class="hero__slide-content">
        <p class="hero__slide-genre">${movie.genre} · ${movie.year}</p>
        <h2 class="hero__slide-title">${movie.title}</h2>
        <p class="hero__slide-desc">${movie.desc}</p>
        <button class="hero__slide-btn" onclick="selectMovie(${movie.id})">Купить билет</button>
      </div>
    </div>
  `).join('');

  dots.innerHTML = featured.map((_, i) => `
    <button class="hero__dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></button>
  `).join('');
}

function goToSlide(index) {
  const slider = document.getElementById('heroSlider');
  const dots = document.querySelectorAll('.hero__dot');
  const totalSlides = document.querySelectorAll('.hero__slide').length;

  currentSlide = (index + totalSlides) % totalSlides;
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

// Автопрокрутка
let autoSlide = setInterval(() => {
  goToSlide(currentSlide + 1);
}, 5000);

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
}

// ===== АФИША =====
function renderMovies() {
  const grid = document.getElementById('moviesGrid');

  grid.innerHTML = movies.map(movie => `
    <div class="movie-card" onclick="selectMovie(${movie.id})">
      <div class="movie-card__poster">
        <img src="${movie.img}" alt="${movie.title}">
      </div>
      <p class="movie-card__genre">${movie.genre}</p>
      <h3 class="movie-card__title">${movie.title}</h3>
      <p class="movie-card__meta">${movie.year} · ${movie.duration}</p>
    </div>
  `).join('');
}

// ===== ВЫБОР ФИЛЬМА =====
function selectMovie(id) {
  selectedMovie = movies.find(m => m.id === id);
  selectedSession = null;
  selectedSeats = [];

  // Показать секцию зала
  const hallSection = document.getElementById('hall');
  hallSection.style.display = 'block';

  // Заполнить информацию
  document.getElementById('selectedMovie').innerHTML = `
    <p class="selected-movie__genre">${selectedMovie.genre} · ${selectedMovie.duration}</p>
    <h2 class="selected-movie__title">${selectedMovie.title}</h2>
    <button class="selected-movie__back" onclick="deselectMovie()">← Назад к афише</button>
  `;

  // Сеансы
  document.getElementById('sessionsList').innerHTML = selectedMovie.sessions.map((s, i) => `
    <button class="session-btn" onclick="selectSession(${i})">
      ${s.time}
      <span class="session-btn__price">${s.price} ₽</span>
    </button>
  `).join('');

  // Скрыть зал пока не выбран сеанс
  document.getElementById('hallMap').style.display = 'none';
  document.getElementById('hallSummary').style.display = 'none';

  // Прокрутка
  hallSection.scrollIntoView({ behavior: 'smooth' });
}

function deselectMovie() {
  selectedMovie = null;
  selectedSession = null;
  selectedSeats = [];
  document.getElementById('hall').style.display = 'none';
  document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
}

// ===== ВЫБОР СЕАНСА =====
function selectSession(index) {
  selectedSession = selectedMovie.sessions[index];
  selectedSeats = [];

  // Активная кнопка сеанса
  document.querySelectorAll('.session-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });

  // Генерируем зал
  hallData = generateHall();
  renderHall();

  document.getElementById('hallMap').style.display = 'block';
  document.getElementById('hallSummary').style.display = 'none';
}

// ===== РЕНДЕР ЗАЛА =====
function renderHall() {
  const container = document.getElementById('hallSeats');

  container.innerHTML = hallData.map((row, rowIndex) => {
    const seatsHTML = row.map((seat, colIndex) => {
      let cls = 'seat';
      let seatNum = colIndex + 1;

      if (seat === 1) {
        cls += ' seat--taken';
      } else if (seat === 2) {
        cls += ' seat--vip';
      }

      // Проверяем, выбрано ли
      const isSelected = selectedSeats.some(s => s.row === rowIndex && s.col === colIndex);
      if (isSelected) {
        cls += ' seat--selected';
      }

      return `<div class="${cls}" 
                   data-row="${rowIndex}" 
                   data-col="${colIndex}"
                   onclick="toggleSeat(${rowIndex}, ${colIndex})">${seatNum}</div>`;
    }).join('');

    return `
      <div class="hall__row">
        <span class="hall__row-label">${rowIndex + 1}</span>
        ${seatsHTML}
        <span class="hall__row-label">${rowIndex + 1}</span>
      </div>
    `;
  }).join('');
}

// ===== ВЫБОР МЕСТА =====
function toggleSeat(row, col) {
  // Нельзя выбрать занятое
  if (hallData[row][col] === 1) return;

  const index = selectedSeats.findIndex(s => s.row === row && s.col === col);

  if (index > -1) {
    selectedSeats.splice(index, 1);
  } else {
    if (selectedSeats.length >= 8) {
      showNotification('Максимум 8 мест за раз');
      return;
    }
    const isVip = hallData[row][col] === 2;
    selectedSeats.push({ row, col, isVip });
  }

  renderHall();
  updateSummary();
}

function updateSummary() {
  const summary = document.getElementById('hallSummary');
  const countEl = document.getElementById('summaryCount');
  const totalEl = document.getElementById('summaryTotal');

  if (selectedSeats.length === 0) {
    summary.style.display = 'none';
    return;
  }

  summary.style.display = 'block';

  const basePrice = selectedSession.price;
  let total = 0;

  selectedSeats.forEach(seat => {
    total += seat.isVip ? basePrice + 150 : basePrice;
  });

  const n = selectedSeats.length;
  const word = declension(n, ['место', 'места', 'мест']);
  countEl.textContent = `${n} ${word}`;
  totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

function declension(n, forms) {
  const abs = Math.abs(n) % 100;
  const n1 = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (n1 > 1 && n1 < 5) return forms[1];
  if (n1 === 1) return forms[0];
  return forms[2];
}

// ===== МОДАЛКА =====
function openModal() {
  const details = document.getElementById('modalDetails');
  const basePrice = selectedSession.price;

  let total = 0;
  selectedSeats.forEach(seat => {
    total += seat.isVip ? basePrice + 150 : basePrice;
  });

  const seatsText = selectedSeats.map(s => 
    `Ряд ${s.row + 1}, Место ${s.col + 1}${s.isVip ? ' (VIP)' : ''}`
  ).join('<br>');

  details.innerHTML = `
    <strong>${selectedMovie.title}</strong><br>
    Сеанс: ${selectedSession.time}<br>
    ${seatsText}<br><br>
    <strong>Итого: ${total.toLocaleString('ru-RU')} ₽</strong>
  `;

  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

// ===== УВЕДОМЛЕНИЕ =====
function showNotification(text) {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    top: 90px;
    right: 30px;
    background: #14141f;
    border: 1px solid #d4a853;
    color: #fff;
    padding: 16px 24px;
    z-index: 500;
    font-size: 0.9rem;
    box-shadow: 0 0 30px rgba(212, 168, 83, 0.2);
  `;
  notif.textContent = text;
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transition = 'opacity 0.3s';
    setTimeout(() => notif.remove(), 300);
  }, 2500);
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
  renderHeroSlider();
  renderMovies();

  // Стрелки карусели
  document.getElementById('heroPrev').addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetAutoSlide();
  });

  document.getElementById('heroNext').addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetAutoSlide();
  });

  // Бургер
  document.getElementById('burger').addEventListener('click', () => {
    document.querySelector('.nav').classList.toggle('active');
  });

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav').classList.remove('active');
    });
  });

  // Купить билеты
  document.getElementById('buyBtn').addEventListener('click', () => {
    if (selectedSeats.length === 0) return;
    openModal();
  });

  // Модалка
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });

  // Форма покупки
  document.getElementById('buyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();

    // Помечаем купленные места как занятые
    selectedSeats.forEach(seat => {
      hallData[seat.row][seat.col] = 1;
    });
    selectedSeats = [];
    renderHall();
    updateSummary();

    showNotification('Билеты куплены! Проверьте почту.');
    document.getElementById('buyForm').reset();
  });

  // Клавиша Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});