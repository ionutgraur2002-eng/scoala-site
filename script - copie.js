// Slider
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
});

// Auto-slide
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, 5000);

// Traduceri
const translations = {
  ro: {
    title: "IP Gimnaziul „Ion Luca Caragiale”",
    subtitle: "Educație • Comunitate • Viitor",
    home: "Acasă",
    teachers: "Profesori",
    students: "Elevi",
    schedule: "Orar",
    calendar: "Calendar școlar",
    events: "Evenimente",
    announcements: "Anunțuri",
    welcome1: "Bine ați venit la gimnaziul nostru!",
    welcome1p: "O școală deschisă, inovatoare și prietenoasă cu elevii.",
    btn_schedule: "Vezi orarul",
    btn_contact: "Contactează-ne",
    welcome2: "Comunitate unită • Valori solide",
    welcome2p: "Respect • Integritate • Perseverență • Colaborare • Excelență",
    btn_teachers: "Cunoaște profesorii",
    announcement1: "Începerea anului școlar 2025-2026",
    announcement1p: "Elevii sunt așteptați cu drag pe 1 septembrie pentru festivitatea de deschidere!"
  },
  ru: {
    title: "Гимназия «Ион Лука Караджале»",
    subtitle: "Образование • Сообщество • Будущее",
    home: "Главная",
    teachers: "Учителя",
    students: "Ученики",
    schedule: "Расписание",
    calendar: "Школьный календарь",
    events: "События",
    announcements: "Объявления",
    welcome1: "Добро пожаловать в нашу гимназию!",
    welcome1p: "Открытая, инновационная и дружелюбная школа.",
    btn_schedule: "Посмотреть расписание",
    btn_contact: "Связаться с нами",
    welcome2: "Единое сообщество • Крепкие ценности",
    welcome2p: "Уважение • Честность • Настойчивость • Сотрудничество • Отличие",
    btn_teachers: "Познакомьтесь с учителями",
    announcement1: "Начало учебного года 2025-2026",
    announcement1p: "Ученики ждут вас 1 сентября на торжественной линейке!"
  }
};

function setLanguage(lang) {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}