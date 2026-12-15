const name = 'Бегайым';
const projectsCount = 0;
const age = 18;
// опыт
const experience = 11;

// Мой уровень разработчика
let developerLevel;

// количество проектов
if (projectsCount < 0) {
  developerLevel = 'Ошибка: количество проектов не может быть отрицательным';
} else if (projectsCount === 0) {
  developerLevel = 'Нет проектов';
} else if (projectsCount <= 2) {
  developerLevel = 'Новичок';
} else if (projectsCount <= 5) {
  developerLevel = 'Начинающий разработчик';
} else if (projectsCount <= 10) {
  developerLevel = 'Продвинутый разработчик';
} else {
  developerLevel = 'Опытный разработчик';
}

let ageStatus;

if (age >= 18) {
  ageStatus = 'Совершеннолетний';
} else {
  ageStatus = 'Несовершеннолетний';
}


let juniorStatus;

if (age >= 18 && experience >= 6 && projectsCount >= 3) {
  juniorStatus = 'Может претендовать на Junior';
} else {
  juniorStatus = 'Пока не может претендовать на Junior';
}



document.querySelector('#level-projects').textContent = projectsCount;

document.querySelector('#developer-level').textContent = developerLevel;

document.querySelector('#age-status').textContent = ageStatus;

document.querySelector('#junior-status').textContent = juniorStatus;

document.querySelector('#experience-result').textContent =
  experience + ' месяцев';





const userRole = 'student';

const isRegistered = true;

const basePrice = 10000;


const correctRole = userRole === 'student' || userRole === 'teacher';


let accessStatus;

if (!isRegistered) {
  accessStatus = 'Доступ запрещён: пользователь не зарегистрирован';
} else if (age < 18) {
  accessStatus = 'Доступ запрещён: пользователь несовершеннолетний';
} else if (isRegistered && age >= 18 && correctRole) {
  accessStatus = 'Доступ разрешён';
} else {
  accessStatus = 'Доступ запрещён';
}


let discountPercent;

if (userRole === 'student') {
  discountPercent = 30;
} else if (userRole === 'teacher') {
  discountPercent = 20;
} else {
  discountPercent = 0;
}


let discountAmount;
let finalPrice;

if (basePrice < 0) {
  discountAmount = 0;
  finalPrice = 0;
} else {
  discountAmount = (basePrice * discountPercent) / 100;

  finalPrice = basePrice - discountAmount;
}



document.querySelector('#access-status').textContent = accessStatus;

document.querySelector('#base-price').textContent = basePrice + ' сом';

document.querySelector('#discount-percent').textContent = discountPercent + '%';

document.querySelector('#discount-amount').textContent =
  discountAmount + ' сом';

document.querySelector('#final-price').textContent = finalPrice + ' сом';



document.querySelector('#registered-result').textContent = isRegistered
  ? 'Да'
  : 'Нет';

document.querySelector('#role-result').textContent = userRole;

document.querySelector('#logic-result').textContent = correctRole
  ? 'Да'
  : 'Нет';



const projectType = document.querySelector('#projectType').value;

let projectCategory;
let projectDescription;
let projectExample;

switch (projectType) {
  case 'web':
    projectCategory = 'Веб-сайт';

    projectDescription = 'Сайт или веб-приложение, работающее в браузере.';

    projectExample = 'Интернет-магазин';

    break;

  case 'mobile':
    projectCategory = 'Мобильное приложение';

    projectDescription = 'Приложение для смартфона или планшета.';

    projectExample = 'Приложение доставки';

    break;

  case 'game':
    projectCategory = 'Игра';

    projectDescription = 'Интерактивный проект с игровым процессом.';

    projectExample = '2D-платформер';

    break;

  case 'design':
    projectCategory = 'UX/UI дизайн';

    projectDescription = 'Проектирование внешнего вида и удобства интерфейса.';

    projectExample = 'Макет в Figma';

    break;

  case 'other':
    projectCategory = 'Другое';

    projectDescription = 'Проект, который не относится к основным категориям.';

    projectExample = 'Собственный проект';

    break;

  default:
    projectCategory = 'Категория не найдена';

    projectDescription = 'Неизвестный тип проекта.';

    projectExample = 'Нет примера';

    break;
}

document.querySelector('#project-category').textContent = projectCategory;

document.querySelector('#project-description').textContent = projectDescription;

document.querySelector('#project-example').textContent = projectExample;


const projectStatus =
  projectsCount >= 3 && experience >= 6 ? 'Завершён' : 'В разработке';


document.querySelector('#profile-name').textContent = name ;

document.querySelector('#final-name').textContent = name ;

document.querySelector('#profile-age').textContent = age + ' лет';

document.querySelector('#final-age').textContent = age + ' лет';

document.querySelector('#final-age-status').textContent = ageStatus;

document.querySelector('#final-projects').textContent = projectsCount;

document.querySelector('#final-level').textContent = developerLevel;

document.querySelector('#final-experience').textContent =
  experience + ' месяцев';

document.querySelector('#final-junior').textContent = juniorStatus;

document.querySelector('#final-category').textContent = projectCategory;

document.querySelector('#final-description').textContent = projectDescription;

document.querySelector('#final-example').textContent = projectExample;

document.querySelector('#final-access').textContent = accessStatus;

document.querySelector('#final-base-price').textContent = basePrice + ' сом';

document.querySelector('#final-discount').textContent =
  discountAmount + ' сом (' + discountPercent + '%)';

document.querySelector('#final-cost').textContent = finalPrice + ' сом';

document.querySelector('#project-status').textContent = projectStatus;
