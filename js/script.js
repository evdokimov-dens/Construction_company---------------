Fancybox.bind("[data-fancybox]", {});

// Бургер-меню
const burger = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

if (burger && navMenu) {
  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    burger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Закрытие по клику вне меню
  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("active") && !navMenu.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });

  // Закрытие по клику на ссылку
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// Данные для фотографий
const images = {
  house1: Array.from({ length: 42 - 37 + 1 }, (_, i) => `img/${37 + i}.jpg`),
  house3: (() => {
    const part1 = Array.from({ length: 49 - 43 + 1 }, (_, i) => `img/${43 + i}.jpg`);
    const part2 = Array.from({ length: 53 - 50 + 1 }, (_, i) => `img/${50 + i}.jpg`);
    const part3 = Array.from({ length: 64 - 54 + 1 }, (_, i) => `img/${54 + i}.jpg`);
    return [...part1, ...part2, ...part3];
  })(),
  house4: Array.from({ length: 69 - 65 + 1 }, (_, i) => `img/${65 + i}.jpg`),
  house5: Array.from({ length: 76 - 70 + 1 }, (_, i) => `img/${70 + i}.jpg`),
  house6: Array.from({ length: 85 - 77 + 1 }, (_, i) => `img/${77 + i}.jpg`),
  house7: Array.from({ length: 89 - 86 + 1 }, (_, i) => `img/${86 + i}.jpg`),
  house8: Array.from({ length: 96 - 90 + 1 }, (_, i) => `img/${90 + i}.jpg`),
  construction1: Array.from({ length: 114 - 97 + 1 }, (_, i) => `img/${97 + i}.jpg`),
  construction2: Array.from({ length: 129 - 115 + 1 }, (_, i) => `img/${115 + i}.jpg`),
  brickwork: Array.from({ length: 11 - 1 + 1 }, (_, i) => `img/${1 + i}.jpg`),
  metal: Array.from({ length: 16 - 12 + 1 }, (_, i) => `img/${12 + i}.jpg`),
  church: Array.from({ length: 25 - 17 + 1 }, (_, i) => `img/${17 + i}.jpg`),
  retaining: Array.from({ length: 36 - 26 + 1 }, (_, i) => `img/${26 + i}.jpg`),
  kpp: Array.from({ length: 139 - 130 + 1 }, (_, i) => `img/${130 + i}.jpg`),
};

function openGallery(arr) {
  Fancybox.show(arr.map((src) => ({ src, type: "image" })));
}

// Готовые дома
const housesGrid = document.getElementById("housesGrid");
if (housesGrid) {
  const keys = ["house1", "house3", "house4", "house5", "house6", "house7", "house8"];
  const details = [
    { loc: "д. Кондратово", time: "5 мес", price: "5 400 000 ₽" },
    { loc: "д. Петровка", time: "6 мес", price: "6 200 000 ₽" },
    { loc: "с. Култаево", time: "4 мес", price: "4 800 000 ₽" },
    { loc: "п. Мулянка", time: "7 мес", price: "7 100 000 ₽" },
    { loc: "д. Горы", time: "5 мес", price: "5 900 000 ₽" },
    { loc: "п. Юг", time: "6 мес", price: "6 500 000 ₽" },
    { loc: "д. Песьянка", time: "5 мес", price: "5 200 000 ₽" },
  ];

  keys.forEach((key, i) => {
    if (!images[key]?.length) return;
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
            <img src="${images[key][0]}" alt="Готовый дом" class="project-card__image" loading="lazy">
            <div class="project-card__content">
                <div class="project-card__details">
                    <p>📍 ${details[i].loc}</p>
                    <p>⏱ ${details[i].time}</p>
                    <p>💰 ${details[i].price}</p>
                </div>
                <button class="project-card__btn" data-category="${key}">Смотреть фото →</button>
            </div>
        `;
    housesGrid.appendChild(card);
  });
}

// Дома в процессе
const constructionGrid = document.getElementById("constructionGrid");
if (constructionGrid) {
  const keys = ["construction1", "construction2"];
  const titles = ["Дом в процессе (этап: кровля)", "Дом в процессе (этап: отделка)"];

  keys.forEach((key, i) => {
    if (!images[key]?.length) return;
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
            <img src="${images[key][0]}" alt="Дом в процессе" class="project-card__image" loading="lazy">
            <div class="project-card__content">
                <p><strong>${titles[i]}</strong></p>
                <button class="project-card__btn" data-category="${key}">Смотреть фото →</button>
            </div>
        `;
    constructionGrid.appendChild(card);
  });
}

// Другие работы
const servicesGrid = document.getElementById("servicesGrid");
if (servicesGrid) {
  const services = [
    { key: "brickwork", title: "Кирпичная кладка", desc: "Качественная кладка любой сложности", icon: "fa-cubes" },
    { key: "metal", title: "Металлоконструкции", desc: "Сварочные работы, навесы, фермы", icon: "fa-wrench" },
    { key: "church", title: "Реконструкция храма", desc: "Восстановление и реставрация", icon: "fa-church" },
    { key: "retaining", title: "Подпорные стены", desc: "Укрепление грунта, дренаж", icon: "fa-mountain" },
    { key: "kpp", title: "КПП из сэндвич-панелей", desc: "Изготовление и монтаж под ключ", icon: "fa-warehouse" },
  ];

  services.forEach((service) => {
    if (!images[service.key]?.length) return;
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
            <div class="service-card__icon"><i class="fas ${service.icon}"></i></div>
            <h3 class="service-card__title">${service.title}</h3>
            <p class="service-card__desc">${service.desc}</p>
            <button class="service-card__btn" data-category="${service.key}">Показать фото</button>
        `;
    servicesGrid.appendChild(card);
  });
}

// Открытие галереи
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  const category = btn.dataset.category;
  if (images[category]?.length) {
    openGallery(images[category]);
  }
});
