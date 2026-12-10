/* ========================================
   LAYCONIC — HAIR POROSITY TEST
======================================== */

// =======================================
// VARIABLES
// =======================================

let scores = { Low: 0, Normal: 0, High: 0 };
let currentQuestion = 0;
let history = [];
let isResultShown = false;

let lang = localStorage.getItem("siteLang") || "en";
if (!["en", "ar"].includes(lang)) {
    lang = "en";
}

// =======================================
// PAGE & NAV TRANSLATIONS
// =======================================

const pageTexts = {
    en: {
        langBtn: "ع",
        nav: {
            "link-test": "Find Your Undertone",
            "link-porosity": "Hair Porosity",
            "link-products": "Makeup",
            "link-palette": "Color Palette",
            "link-hair": "Hair Colors"
        },
        restart: "Restart Test",
        home: "Back to Home"
    },
    ar: {
        langBtn: "E",
        nav: {
            "link-test": "اختبار الأندرتون",
            "link-porosity": "مسامية الشعر",
            "link-products": "المكياج",
            "link-palette": "لوحة الألوان",
            "link-hair": "ألوان الشعر"
        },
        restart: "إعادة الاختبار",
        home: "العودة للرئيسية"
    }
};

// =======================================
// QUIZ DATA
// =======================================

const quizData = {
    en: [
        { q: "How does your hair feel when wet?", a: { Low: "Takes a long time to get wet", Normal: "Gets wet normally", High: "Gets wet instantly" } },
        { q: "How long does your hair take to dry?", a: { Low: "Takes hours", Normal: "Dries in a reasonable time", High: "Dries very quickly" } },
        { q: "How does your hair feel to the touch?", a: { Low: "Very smooth", Normal: "Healthy/Soft", High: "Rough or straw-like" } }
    ],
    ar: [
        { q: "كيف تشعرين بشعرك عند تبليله بالماء؟", a: { Low: "يستغرق وقتاً طويلاً ليتبلل", Normal: "يتبلل بشكل طبيعي", High: "يتبلل فوراً" } },
        { q: "كم يستغرق شعرك ليجف؟", a: { Low: "ساعات طويلة", Normal: "وقت معقول", High: "يجف بسرعة كبيرة" } },
        { q: "كيف ملمس شعرك؟", a: { Low: "ناعم جداً", Normal: "صحي وطري", High: "خشن أو يشبه القش" } }
    ]
};

const resultsData = {
    Low: {
        en: { title: "Low Porosity", desc: "Your cuticles are tightly closed. Use light oils and heat to help products penetrate." },
        ar: { title: "مسامية منخفضة", desc: "طبقات الشعر مغلقة بإحكام. استخدمي زيوت خفيفة وحرارة خفيفة لمساعدة المنتجات على الامتصاص." }
    },
    Normal: {
        en: { title: "Normal Porosity", desc: "Your hair is healthy and absorbs moisture well." },
        ar: { title: "مسامية متوسطة", desc: "شعرك صحي ويمتص الرطوبة بشكل جيد." }
    },
    High: {
        en: { title: "High Porosity", desc: "Your cuticles are open. Use protein treatments and rich butters to seal moisture." },
        ar: { title: "مسامية عالية", desc: "طبقات الشعر مفتوحة. استخدمي علاجات البروتين والزبدة الغنية لحبس الرطوبة." } }
};

// =======================================
// UPDATE LANGUAGE & UI
// =======================================

function updatePorosityLanguage() {
    const t = pageTexts[lang] || pageTexts.en;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.className = `lang-${lang}`;

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
        langBtn.textContent = t.langBtn;
    }

    if (t.nav) {
        Object.entries(t.nav).forEach(([id, label]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = label;
        });
    }

    if (isResultShown) {
        showResult();
    } else {
        loadQuestion();
    }
}

// =======================================
// QUIZ FUNCTIONS
// =======================================

function loadQuestion() {
    isResultShown = false;

    const questionEl = document.getElementById("question");
    const answersEl = document.getElementById("answers");
    const questions = quizData[lang];

    if (!questionEl || !answersEl || !questions || !questions[currentQuestion]) return;

    const data = questions[currentQuestion];
    questionEl.textContent = data.q;
    answersEl.innerHTML = "";

    Object.entries(data.a).forEach(([type, text]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "answer-btn";
        btn.textContent = text;
        btn.addEventListener("click", () => {
            scores[type] = (scores[type] || 0) + 1;
            history.push(type);
            currentQuestion++;
            if (currentQuestion < questions.length) {
                loadQuestion();
            } else {
                showResult();
            }
        });
        answersEl.appendChild(btn);
    });

    if (currentQuestion > 0) {
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "back-btn";
        backBtn.textContent = lang === "ar" ? "السؤال السابق ←" : "← Previous";
        backBtn.addEventListener("click", () => {
            currentQuestion--;
            const last = history.pop();
            if (last && scores[last] > 0) {
                scores[last]--;
            }
            loadQuestion();
        });
        answersEl.appendChild(backBtn);
    }
}

function getWinner() {
    return Object.keys(scores).reduce((a, b) => ((scores[a] || 0) >= (scores[b] || 0) ? a : b));
}

function showResult() {
    isResultShown = true;

    const quizContainer = document.getElementById("quiz");
    if (!quizContainer) return;

    const winner = getWinner();
    const result = resultsData[winner]?.[lang] || resultsData.Normal[lang];
    const t = pageTexts[lang];

    quizContainer.innerHTML = `
        <div class="result-card">
            <h2>${result.title}</h2>
            <p>${result.desc}</p>
            <button type="button" id="restartBtn" class="action-btn">${t.restart}</button>
            <a href="../index.html" class="action-btn" style="text-decoration:none; margin-top:10px; display:inline-block;">${t.home}</a>
        </div>
    `;

    const restartBtn = document.getElementById("restartBtn");
    if (restartBtn) {
        restartBtn.addEventListener("click", restartQuiz);
    }
}

function restartQuiz() {
    isResultShown = false;
    scores = { Low: 0, Normal: 0, High: 0 };
    currentQuestion = 0;
    history = [];

    const quizContainer = document.getElementById("quiz");
    if (quizContainer && !document.getElementById("question")) {
        quizContainer.innerHTML = `
            <h3 id="question"></h3>
            <div id="answers" class="answers-grid"></div>
        `;
    }

    loadQuestion();
}

// =======================================
// LANGUAGE & MENU DELEGATION
// =======================================

document.addEventListener("click", (event) => {
    const clickedLang = event.target.closest("#langBtn");
    if (clickedLang) {
        lang = lang === "ar" ? "en" : "ar";
        localStorage.setItem("siteLang", lang);
        updatePorosityLanguage();
        return;
    }

    const clickedMenu = event.target.closest("#menuBtn");
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("mainNav") || document.getElementById("nav");
    if (clickedMenu && menuBtn && nav) {
        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");
    }
});

// =======================================
// INITIALIZE
// =======================================

document.addEventListener("DOMContentLoaded", () => {
    updatePorosityLanguage();
});