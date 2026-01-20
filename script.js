// --- Translations ---
const translations = {
    az: {
        nav_home: "Ana Səhifə", nav_about: "Haqqımda", nav_services: "Xidmətlər", nav_quiz: "Özünü Sına", nav_contact: "Əlaqə",
        hero_subtitle: "Peşəkar Riyaziyyat Müəlliməsi", hero_desc: "Riyaziyyatı sevmək və onu anlamaq uğurun ilk pilləsidir. 10 ildən artıq təcrübə ilə abituriyentləri və məktəbliləri ən yüksək nəticələrə hazırlayıram.",
        btn_consult: "Məsləhət Alın", btn_quiz: "Testi Başla", btn_whatsapp: "WhatsApp-da Yaz",
        about_p1: "Mən, Rəna Bəxtiyarova, uzun illərdir ki, riyaziyyat elminin sirlərini gənc nəslə aşılayıram. Təhsilim və pedaqoji fəaliyyətim boyunca yüzlərlə şagirdin ali məktəblərə qəbul olmasına vəsilə olmuşam.",
        about_l1: "Ali pedaqoji təhsil və daim yenilənən metodika", about_l2: "Azərbaycan və Rus bölmələri üçün fərdi yanaşma", about_l3: "MİQ və Sertifikasiya imtahanlarına hazırlıq",
        services_subtitle: "Hər səviyyəyə uyğun peşəkar hazırlıq",
        ser_1: "Təkmilləşdirmə", ser_1_desc: "Məktəb proqramının dərindən mənimsənilməsi və zəif nöqtələrin aradan qaldırılması.",
        ser_2: "Buraxılış İmtahanı", ser_2_desc: "9-cu və 11-ci siniflər üçün buraxılış imtahanlarına xüsusi proqramla hazırlıq.",
        ser_3: "Abituriyent Hazırlığı", ser_3_desc: "Ali məktəblərə qəbul imtahanlarına (bütün qruplar üzrə) peşəkar hazırlıq kursu.",
        quiz_subtitle: "Bilgilərini 5 sualda yoxla!", quiz_result: "Nəticəniz:", quiz_call: "Mükəmməl nəticə üçün dərslərimizə qoşulun!",
        contact_desc: "Dərslərə yazılmaq və ya əlavə suallarınız üçün birbaşa əlaqə saxlaya bilərsiniz.",
        pop_title: "Sualınız var?", pop_desc: "Buyurun, konsultasiyaya yazılın!",
        q1: "2x + 5 = 15 tənliyində x-i tapın:", q2: "Üçbucağın oturacağı 10 sm, hündürlüyü 5 sm-dirsə, sahəsi nə qədərdir?", q3: "√144 + √25 cəmi neçədir?", q4: "3³ - 2³ ifadəsinin qiyməti neçədir?", q5: "Sin(90°) dərəcədə neçəyə bərabərdir?"
    },
    ru: {
        nav_home: "Главная", nav_about: "Обо мне", nav_services: "Услуги", nav_quiz: "Тест", nav_contact: "Контакты",
        hero_subtitle: "Профессиональный учитель математики", hero_desc: "Любить математику и понимать её — первый шаг к успеху. С более чем 10-летним опытом я готовлю абитуриентов и школьников к самым высоким результатам.",
        btn_consult: "Консультация", btn_quiz: "Начать тест", btn_whatsapp: "Написать в WhatsApp",
        about_p1: "Я, Рена Бахтиярова, уже много лет обучаю молодое поколение секретам математики. За время моей педагогической деятельности сотни учеников поступили в вузы.",
        about_l1: "Высшее педагогическое образование и современные методики", about_l2: "Индивидуальный подход для азербайджанского и русского секторов", about_l3: "Подготовка к экзаменам MIQ и сертификации",
        services_subtitle: "Профессиональная подготовка для всех уровней",
        ser_1: "Усовершенствование", ser_1_desc: "Глубокое освоение школьной программы и устранение пробелов в знаниях.",
        ser_2: "Выпускные экзамены", ser_2_desc: "Специальная программа подготовки к выпускным экзаменам для 9 и 11 классов.",
        ser_3: "Подготовка абитуриентов", ser_3_desc: "Курс подготовки к вступительным экзаменам в вузы по всем группам.",
        quiz_subtitle: "Проверь свои знания в 5 вопросах!", quiz_result: "Ваш результат:", quiz_call: "Для идеального результата записывайтесь на наши уроки!",
        contact_desc: "Для записи на занятия или по любым вопросам можете связаться со мной напрямую.",
        pop_title: "Есть вопросы?", pop_desc: "Пожалуйста, запишитесь на консультацию!",
        q1: "Найдите x в уравнении 2x + 5 = 15:", q2: "Основание треугольника 10 см, высота 5 см. Какова его площадь?", q3: "Чему равна сумма √144 + √25?", q4: "Чему равно значение выражения 3³ - 2³?", q5: "Чему равен Sin(90°)?"
    }
};

let currentLang = 'az';

function toggleLanguage() {
    currentLang = currentLang === 'az' ? 'ru' : 'az';
    document.getElementById('lang-btn').innerText = currentLang === 'az' ? 'RU' : 'AZ';
    updateContent();
    initQuiz();
}

function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });
}

// --- Theme Toggle ---
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.getElementById('theme-icon');
    if (document.body.classList.contains('dark-mode')) {
        icon.setAttribute('data-lucide', 'moon');
    } else {
        icon.setAttribute('data-lucide', 'sun');
    }
    lucide.createIcons();
}

// --- Quiz Logic ---
let currentQ = 0;
let score = 0;
const questions = [
    { q: "q1", options: ["5", "10", "7", "4"], correct: 0 },
    { q: "q2", options: ["50", "25", "20", "15"], correct: 1 },
    { q: "q3", options: ["13", "17", "19", "12"], correct: 1 },
    { q: "q4", options: ["21", "19", "17", "25"], correct: 1 },
    { q: "q5", options: ["0", "0.5", "1", "-1"], correct: 2 }
];

function initQuiz() {
    currentQ = 0; score = 0;
    document.getElementById('question-area').classList.remove('hidden');
    document.getElementById('result-area').classList.add('hidden');
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQ];
    document.getElementById('q-text').innerText = translations[currentLang][q.q];
    const optionsDiv = document.getElementById('options-area');
    optionsDiv.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn font-semibold';
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(idx);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(idx) {
    if (idx === questions[currentQ].correct) score++;
    currentQ++;
    if (currentQ < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');
    document.getElementById('score-display').innerText = `${score} / ${questions.length}`;
    lucide.createIcons();
}

// --- Popup Timer (1 min) ---
function showPopup() {
    document.getElementById('consult-popup').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}
function closePopup() {
    document.getElementById('consult-popup').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}
setInterval(showPopup, 60000);
document.getElementById('overlay').onclick = closePopup;

// --- Scroll Reveal ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);

window.onload = () => {
    lucide.createIcons();
    initQuiz();
    reveal();
};
