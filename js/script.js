Fancybox.bind("[data-fancybox]", {});

const images = {
  // Готовые дома (после перераспределения)
  house1: Array.from({ length: 42 - 37 + 1 }, (_, i) => `img/${37 + i}.jpg`), // 37-42
  // house2 удалён, его фото и часть house4 перенесены в house3
  house3: (() => {
    // 43-49 (бывший house2) + 50-53 (исходный house3) + 54-64 (из house4)
    const part1 = Array.from({ length: 49 - 43 + 1 }, (_, i) => `img/${43 + i}.jpg`);
    const part2 = Array.from({ length: 53 - 50 + 1 }, (_, i) => `img/${50 + i}.jpg`);
    const part3 = Array.from({ length: 64 - 54 + 1 }, (_, i) => `img/${54 + i}.jpg`);
    return [...part1, ...part2, ...part3];
  })(),
  house4: Array.from({ length: 69 - 65 + 1 }, (_, i) => `img/${65 + i}.jpg`), // 65-69
  house5: Array.from({ length: 76 - 70 + 1 }, (_, i) => `img/${70 + i}.jpg`), // 70-76
  house6: Array.from({ length: 85 - 77 + 1 }, (_, i) => `img/${77 + i}.jpg`), // 77-85
  house7: Array.from({ length: 89 - 86 + 1 }, (_, i) => `img/${86 + i}.jpg`), // 86-89
  house8: Array.from({ length: 96 - 90 + 1 }, (_, i) => `img/${90 + i}.jpg`), // 90-96

  // Дома в процессе строительства
  construction1: Array.from({ length: 114 - 97 + 1 }, (_, i) => `img/${97 + i}.jpg`), // 97-114
  construction2: Array.from({ length: 129 - 115 + 1 }, (_, i) => `img/${115 + i}.jpg`), // 115-129

  // Другие виды работ
  brickwork: Array.from({ length: 11 - 1 + 1 }, (_, i) => `img/${1 + i}.jpg`), // 1-11
  metal: Array.from({ length: 16 - 12 + 1 }, (_, i) => `img/${12 + i}.jpg`), // 12-16
  church: Array.from({ length: 25 - 17 + 1 }, (_, i) => `img/${17 + i}.jpg`), // 17-25
  retaining: Array.from({ length: 36 - 26 + 1 }, (_, i) => `img/${26 + i}.jpg`), // 26-36
  kpp: Array.from({ length: 139 - 130 + 1 }, (_, i) => `img/${130 + i}.jpg`), // 130-139
};

function openGallery(imagesArray) {
  const slides = imagesArray.map((src) => ({ src, type: "image" }));
  Fancybox.show(slides);
}

// Готовые дома
const housesGrid = document.getElementById("housesGrid");
if (housesGrid) {
  const houseKeys = ["house1", "house3", "house4", "house5", "house6", "house7", "house8"];
  houseKeys.forEach((key, index) => {
    const firstImage = images[key][0];
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
            <img src="${firstImage}" alt="Готовый дом ${index + 1}" class="project-card__image" loading="lazy">
            <div class="project-card__content">
                <button class="project-card__btn" data-category="${key}">Смотреть фото →</button>
            </div>
        `;
    housesGrid.appendChild(card);
  });
}

// Дома в процессе строительства
const constructionGrid = document.getElementById("constructionGrid");
if (constructionGrid) {
  const constructionKeys = ["construction1", "construction2"];
  constructionKeys.forEach((key, index) => {
    const firstImage = images[key][0];
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
            <img src="${firstImage}" alt="Дом в процессе ${index + 1}" class="project-card__image" loading="lazy">
            <div class="project-card__content">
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
    { key: "retaining", title: "Подпорные стены", desc: "Дренаж", icon: "fa-mountain" },
    { key: "kpp", title: "КПП из сэндвич-панелей", desc: "Изготовление и монтаж под ключ", icon: "fa-warehouse" },
  ];
  services.forEach((service) => {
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
  const imageArray = images[category];
  if (imageArray && imageArray.length) {
    openGallery(imageArray);
  }
});

// Бургер-меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    burger.classList.toggle("active");
    nav.classList.toggle("active");
  });

  // Закрыть при клике на ссылку
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      nav.classList.remove("active");
    });
  });

  // Закрыть при клике вне меню
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains("active")) {
      burger.classList.remove("active");
      nav.classList.remove("active");
    }
  });
}
