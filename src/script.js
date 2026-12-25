// ЛАБОРАТОРНАЯ РАБОТА №6
// Основы JavaScript: переменные, типы данных и операторы

// Переменные
const name = 'Бегайым';
const profession = 'студент';
const city = 'Токмок';

let age = 20;
let isStudent = true;

const completedProjects = 6;
const monthsOfLearning = 2;
const skillsNumber = 3;

// Арифметические операторы
let newProjects = completedProjects + 1;
let totalProjects = completedProjects + newProjects;

console.log('Всего проектов:', totalProjects);

let monthsAfterYear = monthsOfLearning + 12;
console.log('Месяцев после года обучения:', monthsAfterYear);

let doubleSkills = skillsNumber * 2;
console.log('Навыков после практики:', doubleSkills);

// Составные операторы присваивания
let projectCounter = completedProjects;
projectCounter += 2;

console.log('Проектов после добавления:', projectCounter);

let skillCounter = skillsNumber;
skillCounter *= 2;

console.log('Навыков после увеличения:', skillCounter);

// Преобразование типов
const numberText = '5';
const number = Number(numberText);

console.log('Строка превращена в число:', number);
console.log('5 + 2 =', number + 2);

const ageText = String(age);
console.log('Возраст как строка:', ageText);

// Методы строк
const message = 'Я изучаю JavaScript';

console.log('Длина строки:', message.length);
console.log('Большие буквы:', message.toUpperCase());
console.log('Маленькие буквы:', message.toLowerCase());

// Проверка типов данных
console.log('Тип name:', typeof name);
console.log('Тип age:', typeof age);
console.log('Тип isStudent:', typeof isStudent);
console.log('Тип skillsNumber:', typeof skillsNumber);

// NaN
const wrongNumber = Number('Привет');

console.log('Результат:', wrongNumber);
console.log('Это NaN:', Number.isNaN(wrongNumber));

// Вывод данных лабораторной №6 на страницу
const projectsElement = document.querySelector('#stat-projects');
const experienceElement = document.querySelector('#stat-experience');

const nameElement = document.querySelector('#profile-name');
const professionElement = document.querySelector('#profile-profession');
const cityElement = document.querySelector('#profile-city');
const ageElement = document.querySelector('#profile-age');
const statusElement = document.querySelector('#profile-status');

const aboutTextElement = document.querySelector('#about-text');
const welcomeTextElement = document.querySelector('#welcome-text');

if (nameElement) {
  nameElement.textContent = name;
}

if (professionElement) {
  professionElement.textContent = 'Профессия: ' + profession;
}

if (cityElement) {
  cityElement.textContent = 'Город: ' + city;
}

if (ageElement) {
  ageElement.textContent = 'Возраст: ' + age;
}

if (statusElement) {
  statusElement.textContent = isStudent
    ? 'Статус: студент'
    : 'Статус: не студент';
}

if (aboutTextElement) {
  aboutTextElement.textContent =
    'Меня зовут ' +
    name +
    '. Я изучаю веб-разработку и создаю свои первые сайты.';
}

if (welcomeTextElement) {
  welcomeTextElement.textContent = 'Я изучаю HTML, CSS и JavaScript.';
}

console.log('Имя:', name);
console.log('Профессия:', profession);
console.log('Город:', city);
console.log('Возраст:', age);
console.log('Студент:', isStudent);

// ЛАБОРАТОРНАЯ РАБОТА №8
// Объекты и типы данных JavaScript

// Задание 1 и 2. Создание объекта developer

const developer = {
  name: 'Бегайым',
  position: 'студент',
  age: 20,
  projectCount: 6,
  monthsLearning: 2,
  isAvailable: true,

  skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'],
};

console.log('Имя:', developer.name);
console.log('Профессия:', developer.position);

// Задание 3. Проверка типов данных

console.log('Тип name:', typeof developer.name);
console.log('Тип age:', typeof developer.age);
console.log('Тип projectCount:', typeof developer.projectCount);
console.log('Тип isAvailable:', typeof developer.isAvailable);

// Задание 4. Вложенный объект contacts

developer.contacts = {
  email: 'begaiym@example.com',
  phone: '+996 700 000 000',
  city: 'Токмок',
};

console.log('Email:', developer.contacts.email);
console.log('Телефон:', developer.contacts.phone);
console.log('Город:', developer.contacts.city);

// Задание 5. Квадратные скобки

const propertyName = 'name';

console.log('Имя:', developer['name']);
console.log('Город:', developer['contacts']['city']);
console.log('Имя через переменную:', developer[propertyName]);

// Задание 6. Изменение свойств

console.log('Прежняя профессия:', developer.position);

developer.position = 'JavaScript Developer';
developer.projectCount += 1;
developer.monthsLearning += 2;

console.log('Новая профессия:', developer.position);
console.log('Количество проектов:', developer.projectCount);
console.log('Месяцев обучения:', developer.monthsLearning);

// Задание 7. Добавление новых свойств

developer.status = 'Учусь и работаю';
developer.contacts.telegram = '@student_demo';

console.log('Статус:', developer.status);
console.log('Telegram:', developer.contacts.telegram);

// Задание 8. Проверка наличия свойств через in

console.log('Есть name:', 'name' in developer);
console.log('Есть portfolioUrl:', 'portfolioUrl' in developer);
console.log('Есть contacts:', 'contacts' in developer);
console.log('Есть email:', 'email' in developer.contacts);

// Задание 9. Разница между undefined и null

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log('Есть middleName:', 'middleName' in developer);
console.log(
  'Значение middleName равно undefined:',
  developer.middleName === undefined,
);

console.log('Есть telegram:', 'telegram' in developer.contacts);
console.log(
  'Значение telegram равно null:',
  developer.contacts.telegram === null,
);

// Задание 10. Удаление временного свойства

developer.tempNote = 'Временная информация';

delete developer.tempNote;

console.log('Есть tempNote:', 'tempNote' in developer);
console.log('Значение tempNote:', developer.tempNote);

// Задание 11. Имя в hero

const developerNameElement = document.querySelector('#developer-name');

if (developerNameElement) {
  developerNameElement.textContent = 'Привет! Я ' + developer.name + ' 👋';
}

// Задание 12. Профессия в hero

const developerPositionElement = document.querySelector('#developer-position');

if (developerPositionElement) {
  developerPositionElement.textContent = developer.position;
}

// Задание 13. Город и email в about

const developerCityElement = document.querySelector('#developer-city');

const developerEmailElement = document.querySelector('#developer-email');

if (developerCityElement) {
  developerCityElement.textContent = 'Город: ' + developer.contacts.city;
}

if (developerEmailElement) {
  developerEmailElement.textContent = 'Email: ' + developer.contacts.email;
}

// Задание 14. Статистика

const statProjectsElement = document.querySelector('#stat-projects');

const statExperienceElement = document.querySelector('#stat-experience');

if (statProjectsElement) {
  statProjectsElement.textContent = developer.projectCount;
}

if (statExperienceElement) {
  statExperienceElement.textContent = developer.monthsLearning;
}

// Задание 15. Статус разработчика

const developerAvailabilityElement = document.querySelector(
  '#developer-availability',
);

if (developerAvailabilityElement) {
  if (developer.isAvailable === true) {
    developerAvailabilityElement.textContent = 'Открыт к новым проектам';
  } else {
    developerAvailabilityElement.textContent = 'Сейчас не принимаю проекты';
  }
}

console.log('Итоговый объект developer:', developer);

// ЛАБОРАТОРНАЯ РАБОТА №9
// Массивы и циклы JavaScript

//developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma']

console.log('Массив навыков:', developer.skills);
console.log('Тип skills:', typeof developer.skills);

// Задание 3. Индексы массива

console.log('Первый элемент:', developer.skills[0]);
console.log('Третий элемент:', developer.skills[2]);

console.log(
  'Последний элемент:',
  developer.skills[developer.skills.length - 1],
);

// Задание 4. Изменение элемента массива

let oldSkill = developer.skills[2];

console.log('Старое значение:', oldSkill);

developer.skills[2] = 'TypeScript';

console.log('Новое значение:', developer.skills[2]);

// Возвращаем JavaScript, чтобы сохранить исходный список навыков
developer.skills[2] = 'JavaScript';

// Задание 5. length и количество навыков

const skillsCount = document.querySelector('#skills-count');

if (skillsCount) {
  skillsCount.textContent = developer.skills.length;
}

console.log('Количество навыков:', developer.skills.length);

// Задание 6. Метод push()

const newLength = developer.skills.push('React');

console.log('Новая длина массива:', newLength);
console.log('Добавленный навык:', developer.skills[5]);

// Задание 7. Метод pop()

const removedSkill = developer.skills.pop();

console.log('Удалённый навык:', removedSkill);
console.log('Длина массива:', developer.skills.length);

if (skillsCount) {
  skillsCount.textContent = developer.skills.length;
}

// Задание 8. Цикл for

console.log('Перебор через for:');

for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}

// Задание 9. Цикл while

console.log('Перебор через while:');

let i = 0;

while (i < developer.skills.length) {
  console.log(developer.skills[i]);
  i++;
}

// Задание 10. Цикл for...of

console.log('Перебор через for...of:');

for (const skill of developer.skills) {
  console.log(skill);
}

// Задание 11. Вывод навыков на страницу

const skillsList = document.querySelector('#skills-list');

if (skillsList) {
  for (let i = 0; i < developer.skills.length; i++) {
    const skillElement = document.createElement('span');

    skillElement.textContent = developer.skills[i];

    skillsList.appendChild(skillElement);
  }
}

// Задание 12. Массив услуг

developer.services = [
  {
    value: 'landing',
    icon: '◈',
    title: 'Лендинги',
    description: 'Современные одностраничные сайты с понятной структурой.',
  },
  {
    value: 'adaptive',
    icon: '▦',
    title: 'Адаптивная вёрстка',
    description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.',
  },
  {
    value: 'interactive',
    icon: '⌘',
    title: 'Интерактивность',
    description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.',
  },
];

console.log('Первая услуга:', developer.services[0].title);
console.log('Количество услуг:', developer.services.length);

// Задание 14. Добавление четвёртой услуги
// Важно: сначала создаём массив services, затем добавляем элемент

developer.services.push({
  icon: '⚙',
  title: 'Веб-приложения',
  description: 'Разработка интерактивных веб-приложений.',
});

console.log('Все услуги:', developer.services);
console.log('Количество услуг:', developer.services.length);

// Задание 13 и 15. Создание карточек услуг на странице

const servicesList = document.querySelector('#services-list');

if (servicesList) {
  for (let i = 0; i < developer.services.length; i++) {
    const service = developer.services[i];

    // Создаём основную карточку
    const card = document.createElement('article');
    card.classList.add('service-card');

    // Создаём иконку
    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;

    // Создаём номер карточки
    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(i + 1).padStart(2, '0');

    // Создаём заголовок
    const title = document.createElement('h3');
    title.textContent = service.title;

    // Создаём описание
    const description = document.createElement('p');
    description.textContent = service.description;

    // Создаём стрелку
    const arrow = document.createElement('span');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';

    // Добавляем элементы внутрь карточки
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    // Добавляем карточку на страницу
    servicesList.appendChild(card);
  }
}

// Итоговая проверка

console.log('Итоговый массив навыков:', developer.skills);
console.log('Количество навыков:', developer.skills.length);
console.log('Итоговый массив услуг:', developer.services);
console.log('Количество услуг:', developer.services.length);
console.log('Итоговый объект developer:', developer);

// ЛАБОРАТОРНАЯ РАБОТА №10
// Задание 1. Function Declaration

function sayHello() {
  console.log('Привет, Growing Landing!');
}

sayHello();
sayHello();

// Задание 2. Параметр и аргумент

function greet(name) {
  console.log('Привет, ' + name + '!');
}

greet('Айбек');
greet('Алина');

// Задание 3. Несколько параметров
function calculateTotal(price, quantity) {
  return price * quantity;
}

console.log(calculateTotal(500, 3));

// Задание 4. Возврат значения
function calculateDiscount(price, percent) {
  const discount = (price * percent) / 100;
  return price - discount;
}

const finalPrice = calculateDiscount(1000, 15);

console.log('Цена после скидки:', finalPrice);

// Задание 5. console.log() против return

function printNumber() {
  console.log(10);
}

function returnNumber() {
  return 10;
}

const a = printNumber();
const b = returnNumber();

console.log('Результат первой функции:', a);
console.log('Результат второй функции:', b);

// Задание 6. Область видимости

function getDeveloperInfo() {
  const info = 'Имя разработчика: ' + developer.name;
  return info;
}

console.log(getDeveloperInfo());

// console.log(info); // ReferenceError

// Задание 7. Function Expression

const getProjectCount = function () {
  return developer.projectCount;
};

console.log(getProjectCount());

// Задание 8. Arrow Function

const getExperience = () => developer.monthsLearning;

console.log(getExperience());

// Задание 9. Сравнение трёх способов объявления функций

// Function Declaration
function first() {
  return 'JavaScript';
}

// Function Expression
const second = function () {
  return 'JavaScript';
};

// Arrow Function
const third = () => 'JavaScript';

console.log(first(), second(), third());

// Задание 10. Массив как аргумент

function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}

showSkills(developer.skills);

// Задание 11. Создание элемента навыка

function createSkillTag(skill) {
  const span = document.createElement('span');

  span.classList.add('skill-tag');
  span.textContent = skill;

  return span;
}

// Задание 12. Вывод навыков на страницу

function renderSkills(skills) {
  const skillsList = document.querySelector('#skills-list');

  skillsList.replaceChildren();

  for (let i = 0; i < skills.length; i++) {
    const skillElement = createSkillTag(skills[i]);

    skillsList.appendChild(skillElement);
  }
}

renderSkills(developer.skills);

function createServiceCard(service, index) {
  // Создаём основную карточку
  const card = document.createElement('article');
  card.classList.add('service-card');

  // Создаём элемент для иконки
  const icon = document.createElement('span');
  icon.classList.add('service-icon');
  icon.textContent = service.icon;

  // Создаём номер карточки
  const number = document.createElement('span');
  number.classList.add('card-number');
  number.textContent = String(index + 1).padStart(2, '0');

  // Создаём заголовок
  const title = document.createElement('h3');
  title.textContent = service.title;

  // Создаём описание
  const description = document.createElement('p');
  description.textContent = service.description;

  // Создаём стрелку
  const arrow = document.createElement('span');
  arrow.classList.add('card-arrow');
  arrow.textContent = '↗';

  // Добавляем пять элементов в карточку
  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  const orderButton = document.createElement('button');
  orderButton.type = 'button';
  orderButton.classList.add('service-order');
  orderButton.dataset.service = service.value;
  orderButton.textContent = 'Заказать';
  card.appendChild(orderButton);

  return card;
}

function renderServices(services) {
  const servicesList = document.querySelector('#services-list');

  if (servicesList) {
    // Очищаем контейнер перед выводом
    servicesList.replaceChildren();

    // Перебираем все услуги
    for (let i = 0; i < services.length; i++) {
      const serviceCard = createServiceCard(services[i], i);

      // Добавляем карточку на страницу
      servicesList.appendChild(serviceCard);
    }
  }
}

renderServices(developer.services);

// Меняем название первой услуги
developer.services[0].title = 'Создание лендингов';

// Повторно выводим навыки и услуги
renderSkills(developer.skills);
renderServices(developer.services);


// ЛАБОРАТОРНАЯ РАБОТА №11
// События и интерактивность в JavaScript
// (вставь этот блок в конец script.js вместо старого блока №11)

// ===== ТЕМА =====

// Задание 02. Поиск кнопки переключения темы
const themeBtn = document.querySelector('.theme-toggle');

console.log('Кнопка переключения темы:', themeBtn);

// Задание 05. Синхронизация иконки и aria-атрибутов с состоянием темы
function updateThemeButton() {
  const isDark = document.body.classList.contains('dark');

  themeBtn.textContent = isDark ? '☀' : '☾';
  themeBtn.setAttribute(
    'aria-label',
    isDark ? 'Включить светлую тему' : 'Включить тёмную тему',
  );
  themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
}

// Задания 03–04. Реакция на click и переключение темы
themeBtn.addEventListener('click', function (event) {
  console.log('Тип события:', event.type);
  console.log('Цель события:', event.target);

  document.body.classList.toggle('dark');
  updateThemeButton();
});

updateThemeButton();

// ===== FAQ-АККОРДЕОН =====

// Задание 06. Поиск всех вопросов
const questions = document.querySelectorAll('.faq-question');

console.log('Найдено вопросов:', questions.length);

for (const question of questions) {
  console.log('Вопрос:', question.textContent.trim());
}

// Задания 08, 10. Открытие/закрытие одного элемента + значок и aria-expanded
function setFaqState(item, isOpen) {
  const button = item.querySelector('.faq-question');
  const icon = button.querySelector('span');

  item.classList.toggle('active', isOpen);
  button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

  if (icon) {
    icon.textContent = isOpen ? '−' : '+';
  }
}

// Задания 08–09. Обработчики на всех кнопках, открыт не более одного ответа
for (const button of questions) {
  // В подготовленной вёрстке кнопки могли быть отключены (disabled)
  button.disabled = false;

  button.addEventListener('click', function () {
    const currentItem = button.closest('.faq-item');
    const willOpen = !currentItem.classList.contains('active');

    // Закрываем все остальные вопросы
    for (const item of document.querySelectorAll('.faq-item')) {
      if (item !== currentItem) {
        setFaqState(item, false);
      }
    }

    // Открываем текущий или закрываем его повторным нажатием
    setFaqState(currentItem, willOpen);
  });
}

// ===== СЛАЙДЕР ОТЗЫВОВ =====

// Задание 11. Массив отзывов (учебные, не реальные)
const reviews = [
  {
    text: 'Сайт получился аккуратным, а информацию легко найти.',
    author: 'Айдана',
    rating: 5,
  },
  {
    text: 'Всё понравилось.',
    author: 'Тимур',
    rating: 1,
  },
  {
    text: 'Хорошо работает на телефоне, быстро открывается.',
    author: 'Мээрим',
    rating: 5,
  },
];

let currentIndex = 0;

console.log('Текущий отзыв:', reviews[currentIndex]);

// Задание 12. Элементы слайдера и функция renderSlide()
const reviewTextEl = document.querySelector('#review-text');
const reviewAuthorEl = document.querySelector('#review-author');
const reviewAvatarEl = document.querySelector('.review-avatar');
const ratingEl = document.querySelector('.review-stars');
const counterEl = document.querySelector('#review-counter');

function renderSlide() {
  const review = reviews[currentIndex];

  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;
  reviewAvatarEl.textContent = review.author[0];

  ratingEl.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  ratingEl.setAttribute('aria-label', 'Рейтинг: ' + review.rating + ' из 5');

  counterEl.textContent =
    String(currentIndex + 1).padStart(2, '0') +
    ' / ' +
    String(reviews.length).padStart(2, '0');
}

// Задание 13. Переход вперёд по кругу: 0 → 1 → 2 → 0
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// Задание 14. Переход назад по кругу: 0 → 2 → 1 → 0
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// Задание 15. Подключение кнопок и первый вывод
const prevBtn = document.querySelector('#prev-review');
const nextBtn = document.querySelector('#next-review');

prevBtn.disabled = false;
nextBtn.disabled = false;

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

renderSlide();


// ЛАБОРАТОРНАЯ РАБОТА №12
// Методы массивов и динамическое портфолио
// (удали в script.js весь старый блок №12 и вставь этот код в самый конец)

// ===== ЗАДАНИЕ 01. МАССИВ ПРОЕКТОВ =====

const projects = [
  // ЛЕНДИНГИ
  {
    id: 1,
    title: 'Creative Studio',
    description: 'Современный сайт для творческой студии.',
    category: 'landing',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 5,
    year: 2026,
    image: 'public/images/project-01.jpg'
  },
  {
    id: 2,
    title: 'Travel World',
    description: 'Сайт туристического агентства.',
    category: 'landing',
    technologies: ['HTML', 'CSS'],
    rating: 4,
    year: 2025,
    image: 'public/images/project-02.jpg'
  },
  {
    id: 3,
    title: 'Beauty Space',
    description: 'Лендинг студии красоты.',
    category: 'landing',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 5,
    year: 2026,
    image: 'public/images/project-03.jpg'
  },
  {
    id: 4,
    title: 'Coffee House',
    description: 'Сайт уютной кофейни.',
    category: 'landing',
    technologies: ['HTML', 'CSS'],
    rating: 4,
    year: 2024,
    image: 'public/images/project-04.jpg'
  },

  // ИНТЕРНЕТ-МАГАЗИНЫ
  {
    id: 5,
    title: 'Fashion Store',
    description: 'Интернет-магазин одежды.',
    category: 'shop',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 5,
    year: 2026,
    image: 'public/images/project-05.jpg'
  },
  {
    id: 6,
    title: 'Tech Market',
    description: 'Магазин современной электроники.',
    category: 'shop',
    technologies: ['HTML', 'CSS', 'React'],
    rating: 4,
    year: 2025,
    image: 'public/images/project-06.jpg'
  },
  {
    id: 7,
    title: 'Book World',
    description: 'Онлайн-магазин книг.',
    category: 'shop',
    technologies: ['HTML', 'CSS'],
    rating: 5,
    year: 2024,
    image: 'public/images/project-07.jpg'
  },
  {
    id: 8,
    title: 'Flower Shop',
    description: 'Магазин цветов с каталогом.',
    category: 'shop',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 4,
    year: 2026,
    image: 'public/images/project-08.jpg'
  },

  // ПРИЛОЖЕНИЯ
  {
    id: 9,
    title: 'Task Manager',
    description: 'Приложение для управления задачами.',
    category: 'app',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 5,
    year: 2026,
    image: 'public/images/project-09.jpg'
  },
  {
    id: 10,
    title: 'Weather App',
    description: 'Приложение прогноза погоды.',
    category: 'app',
    technologies: ['HTML', 'CSS', 'React'],
    rating: 4,
    year: 2025,
    image: 'public/images/project-10.jpg'
  },
  {
    id: 11,
    title: 'Finance Tracker',
    description: 'Приложение для учёта расходов.',
    category: 'app',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    rating: 5,
    year: 2026,
    image: 'public/images/project-11.jpg'
  },
  {
    id: 12,
    title: 'Notes App',
    description: 'Приложение для хранения заметок.',
    category: 'app',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    rating: 4,
    year: 2025,
    image: 'public/images/project-12.jpg'
  }
];

// У лендингов React нет — комбинация «Лендинги + React» даст пустой результат (Empty State)

console.log('Все проекты:', projects);
console.log('Количество проектов:', projects.length);

// ===== ЗАДАНИЕ 04. НАЗВАНИЯ ПРОЕКТОВ (map) =====

const projectTitles = projects.map(project => project.title);

console.log('Названия проектов:', projectTitles);
console.log('Длина совпадает с projects.length:', projectTitles.length === projects.length);

// ===== ЗАДАНИЕ 05. ПРОЕКТ ПО ID (find) =====

const existingProject = projects.find(project => project.id === 5);
const missingProject = projects.find(project => project.id === 99);

console.log('Проект с ID 5:', existingProject);
console.log('Проект с ID 99:', missingProject); // undefined

// Если проект не найден, find вернёт undefined.
// Обращение missingProject.title вызвало бы ошибку TypeError,
// поэтому сначала проверяем, что результат существует.
if (missingProject) {
  console.log('Название:', missingProject.title);
} else {
  console.log('Проект с ID 99 не найден');
}

// ===== ЗАДАНИЕ 06. ПРОВЕРКА ТЕХНОЛОГИИ (some + includes) =====

const hasReact = projects.some(project => project.technologies.includes('React'));
const hasVue = projects.some(project => project.technologies.includes('Vue'));

console.log('Есть проект с React:', hasReact); // true
console.log('Есть проект с Vue:', hasVue);     // false

// ===== ЭЛЕМЕНТЫ СТРАНИЦЫ =====

const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.querySelector('#tech');
const sortSelect = document.querySelector('#sort');
const countElement = document.querySelector('#count');
const projectsList = document.querySelector('#projects-list');
const emptyState = document.querySelector('#empty-state');
const showMoreButton = document.querySelector('#show-more');

// ===== ЕДИНОЕ СОСТОЯНИЕ (задание 15) + лимит (задание 13) =====

let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;
let query = ''

const categoryNames = {
  landing: 'Лендинг',
  shop: 'Магазин',
  app: 'Приложение'
};

// ===== ЗАДАНИЕ 07. СОЗДАНИЕ КАРТОЧКИ =====

function createProjectCard(project) {
  const card = document.createElement('article');
  card.classList.add('project-card', 'project-' + project.category);

  // Верхняя часть: изображение, бейдж категории, крупный номер
  const art = document.createElement('div');
  art.classList.add('project-art');

  const bigNumber = document.createElement('span');
  bigNumber.classList.add('art-big');
  bigNumber.textContent = String(project.id).padStart(2, '0');

  const image = document.createElement('img');
  image.src = project.image;
  image.alt = project.title;
  // Если файла картинки нет — прячем img, остаётся красивый градиент
  image.addEventListener('error', () => {
    image.classList.add('hidden');
  });

  const badge = document.createElement('span');
  badge.classList.add('project-badge');
  badge.textContent = categoryNames[project.category];

  art.appendChild(bigNumber);
  art.appendChild(image);
  art.appendChild(badge);

  // Текстовая часть
  const body = document.createElement('div');
  body.classList.add('project-body');

  const title = document.createElement('h3');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.classList.add('project-description');
  description.textContent = project.description;

  // Теги технологий берутся из массива
  const tags = document.createElement('div');
  tags.classList.add('project-tags');

  project.technologies.forEach(technologyName => {
    const tag = document.createElement('span');
    tag.textContent = technologyName;
    tags.appendChild(tag);
  });

  // Нижняя часть: рейтинг и год
  const footer = document.createElement('div');
  footer.classList.add('project-footer');

  const rating = document.createElement('span');
  rating.classList.add('project-rating');
  rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
  rating.setAttribute('aria-label', 'Рейтинг: ' + project.rating + ' из 5');

  const year = document.createElement('span');
  year.classList.add('project-year');
  year.textContent = project.year;

  footer.appendChild(rating);
  footer.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tags);
  body.appendChild(footer);

  card.appendChild(art);
  card.appendChild(body);

  return card;
}

// ===== ЗАДАНИЕ 08. ВЫВОД КАРТОЧЕК =====

function renderProjects(list, limit = 4) {
  // Очищаем контейнер, чтобы карточки не дублировались
  projectsList.textContent = '';

  list.slice(0, limit).forEach(project => {
    projectsList.appendChild(createProjectCard(project));
  });
}

// ===== ЗАДАНИЕ 09. ФИЛЬТР ПО КАТЕГОРИИ =====

function filterProjects(list, category = 'all') {
  if (category === 'all') {
    return list;
  }

  return list.filter(project => project.category === category);
}

// ===== ЗАДАНИЕ 10. ФИЛЬТР ПО ТЕХНОЛОГИИ =====

function filterByTechnology(list, technology = 'all') {
  if (technology === 'all') {
    return list;
  }

  return list.filter(project => project.technologies.includes(technology));
}

// ===== ЗАДАНИЕ 11. СОРТИРОВКА =====

function sortProjects(list, sortBy = 'default') {
  // Копия массива (spread), чтобы sort() не менял исходный порядок
  const sorted = [...list];

  if (sortBy === 'title-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'title-desc') {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'year') {
    sorted.sort((a, b) => b.year - a.year);
  }

  return sorted;
}

// ===== ЗАДАНИЕ 12. СЧЁТЧИК =====

function updateCounter(count) {
  const shown = Math.min(count, limit);

  countElement.textContent =
    'Найдено: ' + count + ' из ' + projects.length + ' | Показано: ' + shown;
}

// ===== ЗАДАНИЕ 14. EMPTY STATE И КНОПКА «ПОКАЗАТЬ ЕЩЁ» =====

function updateEmptyState(list) {
  // Сообщение видно только если проектов нет
  emptyState.classList.toggle('hidden', list.length !== 0);

  // Кнопка скрыта, если показано всё (в том числе при нуле)
  showMoreButton.classList.toggle('hidden', limit >= list.length);
}

// ===== ЗАДАНИЕ 13. ПОКАЗАТЬ ЕЩЁ =====

function showMore() {
  limit += 4;
  updateProjects();
}

// ===== ЗАДАНИЕ 15. ЕДИНОЕ ОБНОВЛЕНИЕ =====

function updateProjects() {
  // Каждый этап получает результат предыдущего
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(projects, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// ===== ОБРАБОТЧИКИ СОБЫТИЙ =====

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    limit = 4;

    categoryButtons.forEach(item => {
      item.classList.toggle('active', item === button);
    });

    updateProjects();
  });
});

techSelect.addEventListener('change', () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener('change', () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreButton.addEventListener('click', showMore);

// Первое отображение — после подключения событий
updateProjects();

// ЛАБОРАТОРНАЯ РАБОТА №13
// Формы, RegExp, валидация, поиск
// (вставь этот блок в самый конец script.js, после блока №12)

// ===== ЗАДАНИЯ 02–05. ПОИСК ПРОЕКТОВ =====

const searchInput = document.querySelector('#project-search');
const searchClearButton = document.querySelector('#search-clear');

// Задания 03–04. Поиск по title, description и technologies
function searchProjects(list, query = '') {
  const text = query.trim().toLowerCase();

  return list.filter(project =>
    project.title.toLowerCase().includes(text) ||
    project.description.toLowerCase().includes(text) ||
    project.technologies.some(tech => tech.toLowerCase().includes(text))
  );
}
// Пустой запрос: includes('') всегда true, поэтому вернутся все проекты.

// Задание 05. Ввод в поле меняет состояние query и сбрасывает лимит
searchInput.addEventListener('input', () => {
  query = searchInput.value;
  limit = 4;
  updateProjects();
});

// Задание 02. Кнопка очистки
searchClearButton.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  limit = 4;
  updateProjects();
  searchInput.focus();
});

// ===== ЗАДАНИЕ 06. ЭЛЕМЕНТЫ ФОРМЫ =====

const contactForm = document.querySelector('#contact-form');

const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const phoneInput = document.querySelector('#contact-phone');
const serviceSelect = document.querySelector('#contact-service');
const messageInput = document.querySelector('#contact-message');
const agreementInput = document.querySelector('#contact-agreement');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const phoneError = document.querySelector('#phone-error');
const serviceError = document.querySelector('#service-error');
const messageError = document.querySelector('#message-error');
const agreementError = document.querySelector('#agreement-error');

const messageCounter = document.querySelector('#message-counter');
const formFeedback = document.querySelector('#form-feedback');

// Регулярные выражения
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Показ результата проверки: пишет текст ошибки, ставит классы и aria-invalid
// Возвращает true, если ошибки нет
function showResult(input, error, errorText) {
  error.textContent = errorText;
  input.classList.toggle('invalid', errorText !== '');
  input.classList.toggle('valid', errorText === '');
  input.setAttribute('aria-invalid', String(errorText !== ''));

  return errorText === '';
}

// ===== ЗАДАНИЕ 08. ВАЛИДАЦИЯ ИМЕНИ =====

function validateName() {
  const value = nameInput.value.trim();
  let errorText = '';

  if (value === '') {
    errorText = 'Введите имя';
  } else if (value.length < 2 || value.length > 50) {
    errorText = 'Имя должно содержать от 2 до 50 символов';
  } else if (!nameRe.test(value)) {
    errorText = 'Имя может содержать только буквы, пробел и дефис';
  }

  return showResult(nameInput, nameError, errorText);
}

// ===== ЗАДАНИЕ 09. ВАЛИДАЦИЯ EMAIL =====

function validateEmail() {
  const value = emailInput.value.trim();
  let errorText = '';

  if (value === '') {
    errorText = 'Введите email';
  } else if (!emailRe.test(value)) {
    errorText = 'Введите корректный email, например student@example.com';
  }

  return showResult(emailInput, emailError, errorText);
}

// ===== ЗАДАНИЕ 10. ВАЛИДАЦИЯ ТЕЛЕФОНА =====

function validatePhone() {
  // Убираем пробелы, скобки и дефисы
  const value = phoneInput.value.trim().replace(/[\s()-]/g, '');
  let errorText = '';

  if (value === '') {
    errorText = 'Введите номер телефона';
  } else if (!phoneRe.test(value)) {
    errorText = 'Номер должен быть в формате +996 и девять цифр';
  }

  return showResult(phoneInput, phoneError, errorText);
}

// ===== ЗАДАНИЕ 11. МАСКА ТЕЛЕФОНА =====

function formatPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, '');

  // Убираем код страны, если он уже есть (маска или вставка полного номера)
  if (rawValue.trim().startsWith('+996') || (digits.length > 9 && digits.startsWith('996'))) {
    digits = digits.slice(3);
  }

  // Национальная часть — не больше девяти цифр
  digits = digits.slice(0, 9);

  // Пустое поле остаётся пустым (работают Backspace и очистка)
  if (digits === '') {
    return '';
  }

  let result = `+996 (${digits.slice(0, 3)}`;

  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

  return result;
}

phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

// ===== ЗАДАНИЕ 12. УСЛУГА, СООБЩЕНИЕ, СОГЛАСИЕ =====

function validateService() {
  const errorText = serviceSelect.value === '' ? 'Выберите услугу' : '';

  return showResult(serviceSelect, serviceError, errorText);
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let errorText = '';

  if (length < 10) {
    errorText = 'Сообщение должно содержать минимум 10 символов';
  } else if (length > 500) {
    errorText = 'Сообщение должно содержать не больше 500 символов';
  }

  return showResult(messageInput, messageError, errorText);
}

function validateAgreement() {
  const errorText = agreementInput.checked ? '' : 'Необходимо согласие на обработку данных';

  return showResult(agreementInput, agreementError, errorText);
}

// Счётчик фактической длины сообщения
function updateMessageCounter() {
  messageCounter.textContent = messageInput.value.length + ' / 500';
}

messageInput.addEventListener('input', updateMessageCounter);

// Проверка поля, когда пользователь его покинул
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
messageInput.addEventListener('blur', validateMessage);
serviceSelect.addEventListener('change', validateService);
agreementInput.addEventListener('change', validateAgreement);

updateMessageCounter();

// ===== ЗАДАНИЯ 07 И 13. ОТПРАВКА ФОРМЫ =====

// Очистка стилей и ошибок после успешной отправки
function clearFormState() {
  const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
  const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

  fields.forEach(field => {
    field.classList.remove('valid', 'invalid');
    field.removeAttribute('aria-invalid');
  });

  errors.forEach(error => {
    error.textContent = '';
  });
}

contactForm.addEventListener('submit', event => {
  // Страница не должна перезагружаться
  event.preventDefault();

  // Вызываем все шесть проверок отдельно, чтобы все ошибки показались сразу
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isServiceValid = validateService();
  const isMessageValid = validateMessage();
  const isAgreementValid = validateAgreement();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isServiceValid &&
    isMessageValid &&
    isAgreementValid;

  // При ошибке форму не очищаем
  if (!isFormValid) {
    formFeedback.textContent = 'Проверьте поля формы: есть ошибки.';
    formFeedback.className = 'error';
    return;
  }

  // Собираем данные (ключи совпадают с name полей)
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  console.log('Данные формы:', data);
  console.log('Согласие:', data.agreement); // "on", если checkbox отмечен

  // Локальное подтверждение без сервера
  formFeedback.textContent =
    'Спасибо, ' + data.name.trim() + '! Заявка принята (локальная имитация отправки).';
  formFeedback.className = 'success';

  contactForm.reset();
  clearFormState();
  updateMessageCounter();
});

// ===== ЗАДАНИЕ 14. КНОПКИ «ЗАКАЗАТЬ» В КАРТОЧКАХ УСЛУГ =====

// Карточки создаются JS-ом, поэтому ловим клик на контейнере (делегирование)
const servicesContainer = document.querySelector('#services-list');

servicesContainer.addEventListener('click', event => {
  const orderButton = event.target.closest('.service-order');

  if (!orderButton) {
    return;
  }

  // dataset.service совпадает с value у option
  serviceSelect.value = orderButton.dataset.service;

  if (serviceSelect.classList.contains('invalid')) {
    validateService();
  }

  contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  nameInput.focus({ preventScroll: true });
});

// Лабораторная №14. Подключается после script.js и дополняет его.
// Слушатели с true на window срабатывают раньше старых, а stopPropagation отключает старые.

// Задание 3: тема
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? '☀' : '☾';
  themeBtn.setAttribute('aria-pressed', String(dark));
}
applyTheme(localStorage.getItem('theme') === 'dark');
window.addEventListener('click', event => {
  if (!event.target.closest('.theme-toggle')) return;
  event.stopPropagation();
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}, true);

// Безопасное чтение из LocalStorage
function loadJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Задания 7–8: избранное
const savedIds = loadJSON('favorites', []);
let favorites = Array.isArray(savedIds) ? savedIds : [];
let onlyFavorites = false;
const favButton = document.querySelector('#fav-filter');

const baseCard = createProjectCard;
createProjectCard = project => {
  const card = baseCard(project);
  const isFavorite = favorites.includes(project.id);
  const heart = document.createElement('button');
  heart.type = 'button';
  heart.classList.add('heart');
  heart.textContent = isFavorite ? '♥' : '♡';
  heart.setAttribute('aria-pressed', String(isFavorite));
  heart.setAttribute('aria-label', 'Избранное');
  heart.addEventListener('click', () => {
    favorites = favorites.includes(project.id)
      ? favorites.filter(id => id !== project.id)
      : [...favorites, project.id];
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateProjects();
  });
  card.appendChild(heart);
  return card;
};

updateProjects = () => {
  let list = filterProjects(searchProjects(projects, query), category);
  list = filterByTechnology(list, technology);
  if (onlyFavorites) list = list.filter(p => favorites.includes(p.id));
  list = sortProjects(list, sortBy);
  renderProjects(list, limit);
  updateCounter(list.length);
  updateEmptyState(list);
  document.querySelector('#fav-count').textContent = favorites.length;
};

favButton.addEventListener('click', () => {
  onlyFavorites = !onlyFavorites;
  favButton.setAttribute('aria-pressed', String(onlyFavorites));
  limit = 4;
  updateProjects();
});

// Задание 4: фильтры
const saved = loadJSON('filters', {});
category = saved.category ?? category;
technology = saved.technology ?? technology;
sortBy = saved.sortBy ?? sortBy;
techSelect.value = technology;
sortSelect.value = sortBy;
categoryButtons.forEach(b => b.classList.toggle('active', b.dataset.category === category));

function saveFilters() {
  localStorage.setItem('filters', JSON.stringify({ category, technology, sortBy }));
}
categoryButtons.forEach(b => b.addEventListener('click', saveFilters));
techSelect.addEventListener('change', saveFilters);
sortSelect.addEventListener('change', saveFilters);
updateProjects();

// Задания 9–10: автослайдер
const slider = document.querySelector('#reviews .container');
let intervalId = null;
function startSlider() {
  if (intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}
slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);
startSlider();

// Задание 11: Debounce
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}
const delayedUpdate = debounce(() => updateProjects(), 300);
window.addEventListener('input', event => {
  if (event.target !== searchInput) return;
  event.stopPropagation();
  query = searchInput.value;
  limit = 4;
  delayedUpdate();
}, true);

// Задание 5: черновик
messageInput.value = localStorage.getItem('draft') ?? '';
updateMessageCounter();
messageInput.addEventListener('input', () => localStorage.setItem('draft', messageInput.value));

// Задания 12–14: Promise, async/await, состояния формы
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve('Заявка принята!');
      else reject(new Error('Ошибка отправки. Попробуйте ещё раз.'));
    }, 2000);
  });
}

function setState(type, message = '') {
  const box = document.querySelector('#form-status');
  box.classList.remove('loading', 'success', 'error');
  box.classList.add(type);
  box.hidden = false;
  box.querySelector('.spinner').hidden = type !== 'loading';
  document.querySelector('#status-text').textContent = message;
}

function lockForm(locked) {
  Array.from(contactForm.elements).forEach(el => (el.disabled = locked));
}

let sending = false;
window.addEventListener('submit', async event => {
  if (event.target !== contactForm) return;
  event.preventDefault();
  event.stopPropagation();
  if (sending) return;
  const checks = [validateName(), validateEmail(), validatePhone(),
    validateService(), validateMessage(), validateAgreement()];
  if (!checks.every(Boolean)) {
    setState('error', 'Проверьте поля формы: есть ошибки.');
    return;
  }
  const data = Object.fromEntries(new FormData(contactForm));
  console.log('Данные формы:', data);
  sending = true;
  lockForm(true);
  setState('loading', 'Отправляем...');
  try {
    const result = await sendForm(Math.random() > 0.3);
    contactForm.reset();
    clearFormState();
    updateMessageCounter();
    localStorage.removeItem('draft');
    setState('success', result);
  } catch (err) {
    setState('error', err.message);
  } finally {
    sending = false;
    lockForm(false);
  }
}, true);

// Задание 1: JSON
const jsonProjects = JSON.stringify(projects);
console.log(typeof jsonProjects, JSON.parse(jsonProjects).length, projects.length);

// Задание 6: SessionStorage
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;

// Кнопки «Заказать» выбирают нужную услугу
developer.services[1].value = 'responsive';
developer.services[3].value = 'webapp';
renderServices(developer.services);

