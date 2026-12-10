/* ========================================
   LAYCONIC — UNDERTONE TEST
======================================== */

// ========================================
// VARIABLES
// ========================================

let scores = {
    Cool: 0,
    Warm: 0,
    Neutral: 0,
    Olive: 0
};

let currentQuestion = 0;

let history = [];

let isResultShown = false;

let lang = localStorage.getItem("siteLang") || "en";

if (!["en", "ar"].includes(lang)) {
    lang = "en";
}

// ========================================
// PAGE TRANSLATIONS
// ========================================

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
        intro: "THE BEAUTY EDIT · FIND YOUR UNDERTONE",
        eyebrow: "YOUR PERSONAL BEAUTY GUIDE",
        title: "Discover Your <em>Undertone</em>",

        description:
            "Answer a few simple questions to discover the undertone that complements your natural beauty.",

        quiz: "THE UNDERTONE QUIZ",

        quote:
            "Beauty begins with understanding what makes you uniquely you.",

        quoteFooter: "LAYCONIC · THE BEAUTY EDIT",

        footer: "THE BEAUTY EDIT — MADE PERSONAL.",

        copyright: "© 2026 LAYCONIC",

        previous: "← Previous Question",

        resultEyebrow: "YOUR PERSONAL BEAUTY ANALYSIS",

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
        intro: "عالم الجمال · اكتشفي أندرتون بشرتك",

        eyebrow: "دليلكِ الشخصي للجمال",

        title: "اكتشفي أندرتون بشرتك",

        description:
            "أجيبي عن بعض الأسئلة البسيطة لاكتشاف الأندرتون الذي يتناغم مع جمالك الطبيعي.",

        quiz: "اختبار الأندرتون",

        quote:
            "يبدأ الجمال بفهم التفاصيل التي تجعلكِ مميزة.",

        quoteFooter: "LAYCONIC · عالم الجمال",

        footer: "عالم الجمال — مصمم ليكون أقرب إليكِ.",

        copyright: "© 2026 LAYCONIC",

        previous: "السؤال السابق ←",

        resultEyebrow: "تحليل الأندرتون الخاص بكِ",

        restart: "إعادة الاختبار",

        home: "العودة للرئيسية"
    }

};

// ========================================
// UPDATE PAGE LANGUAGE
// ========================================

function updatePageLanguage() {

    const t = pageTexts[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.className = `lang-${lang}`;

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
        langBtn.textContent = t.langBtn;
    }

    if (t.nav) {
        Object.entries(t.nav).forEach(([id, label]) => {
            const linkEl = document.getElementById(id);
            if (linkEl) linkEl.textContent = label;
        });
    }

    const setIfExists = (id, val, isHTML = false) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (isHTML) {
            el.innerHTML = val;
        } else {
            el.textContent = val;
        }
    };

    setIfExists("intro-text", t.intro);
    setIfExists("page-eyebrow", t.eyebrow);
    setIfExists("page-title", t.title, true);
    setIfExists("page-description", t.description);
    setIfExists("side-quote", t.quote);
    setIfExists("quote-footer", t.quoteFooter);
    setIfExists("footer-text", t.footer);
    setIfExists("copyright-text", t.copyright);
    setIfExists("quiz-eyebrow", t.quiz);

    if (isResultShown) {
        showResult();
    } else if (quizData[lang] && quizData[lang][currentQuestion]) {
        loadQuestion();
    }

}

// ========================================
// QUIZ QUESTIONS
// ========================================

const quizData = {

    en: [

        {
            q: "What color are the veins on your wrist in natural daylight?",

            a: {
                Cool: "Blue or Purple",
                Warm: "Green",
                Neutral: "A mix of blue and green",
                Olive: "Green with a gray tint"
            }
        },

        {
            q: "Which jewelry looks better on you?",

            a: {
                Cool: "Silver",
                Warm: "Gold",
                Neutral: "Both look good",
                Olive: "Antique gold or both"
            }
        },

        {
            q: "When you wear pure white, how does your face look?",

            a: {
                Cool: "Bright and fresh",
                Warm: "A little pale",
                Neutral: "Looks normal",
                Olive: "Looks slightly dull"
            }
        },

        {
            q: "Which color makes your face look healthier?",

            a: {
                Cool: "Pink",
                Warm: "Peach",
                Neutral: "Both",
                Olive: "Olive green"
            }
        },

        {
            q: "Which lipstick shade usually looks best on you?",

            a: {
                Cool: "Berry or Rose",
                Warm: "Coral or Peach",
                Neutral: "Most shades",
                Olive: "Brown Nude"
            }
        },

        {
            q: "Which clothing colors make you receive the most compliments?",

            a: {
                Cool: "Blue, Purple, Pink",
                Warm: "Orange, Camel, Mustard",
                Neutral: "Almost every color",
                Olive: "Olive, Brown, Cream"
            }
        },

        {
            q: "What best describes your natural skin tone?",

            a: {
                Cool: "Pink or rosy",
                Warm: "Golden",
                Neutral: "Neither pink nor golden",
                Olive: "Golden with a slight green tint"
            }
        }

    ],

    // ARABIC QUESTIONS

    ar: [

        {
            q: "ما لون عروق معصمك في ضوء النهار؟",

            a: {
                Cool: "أزرق أو بنفسجي",
                Warm: "أخضر",
                Neutral: "مزيج بين الأزرق والأخضر",
                Olive: "أخضر مائل للرمادي"
            }
        },

        {
            q: "أي نوع من المجوهرات يناسبك أكثر؟",

            a: {
                Cool: "الفضة",
                Warm: "الذهب",
                Neutral: "كلاهما",
                Olive: "الذهب المعتق أو كلاهما"
            }
        },

        {
            q: "عند ارتداء اللون الأبيض الصافي، كيف تبدو بشرتك؟",

            a: {
                Cool: "مشرقة",
                Warm: "باهتة قليلاً",
                Neutral: "طبيعية",
                Olive: "تميل للرمادي"
            }
        },

        {
            q: "أي لون يعطي وجهك إشراقة أكثر؟",

            a: {
                Cool: "الوردي",
                Warm: "الخوخي",
                Neutral: "كلاهما",
                Olive: "الزيتوني"
            }
        },

        {
            q: "أي درجة من أحمر الشفاه تبدو أجمل عليك؟",

            a: {
                Cool: "وردي أو توتي",
                Warm: "خوخي أو مرجاني",
                Neutral: "معظم الدرجات",
                Olive: "بني نيود"
            }
        },

        {
            q: "أي ألوان الملابس تحصلين معها على أكثر الإطراءات؟",

            a: {
                Cool: "الأزرق أو البنفسجي",
                Warm: "البرتقالي أو الجملي",
                Neutral: "معظم الألوان",
                Olive: "الزيتوني أو البني"
            }
        },

        {
            q: "كيف تصفين لون بشرتك الطبيعي؟",

            a: {
                Cool: "وردي أو مائل للوردي",
                Warm: "ذهبي",
                Neutral: "متوازن",
                Olive: "ذهبي مائل للزيتوني"
            }
        }

    ]

};

// ========================================
// RESULTS DATA
// ========================================

const resultsData = {

    Cool: {

        en: {
            title: "❄️ Your Undertone is Cool",

            desc:
                "Cool tones suit you best. Choose silver jewelry, cool pinks, berry shades, blue-based reds, and ash hair colors."
        },

        ar: {
            title: "❄️ الأندرتون الخاص بك بارد",

            desc:
                "الألوان الباردة تناسبك أكثر، مثل الفضي، الوردي البارد، التوتي، الأحمر المزرق، وألوان الشعر الرمادية."
        }

    },

    Warm: {

        en: {
            title: "☀️ Your Undertone is Warm",

            desc:
                "Warm shades are your best choice. Gold jewelry, peach, coral, camel, caramel and warm browns will make your skin glow."
        },

        ar: {
            title: "☀️ الأندرتون الخاص بك دافئ",

            desc:
                "الألوان الدافئة هي الأنسب لك، مثل الذهبي، الخوخي، المرجاني، الكراميل والبني الدافئ."
        }

    },

    Neutral: {

        en: {
            title: "✨ Your Undertone is Neutral",

            desc:
                "You're lucky! Both warm and cool shades look great on you, so you have many options."
        },

        ar: {
            title: "✨ الأندرتون الخاص بك محايد",

            desc:
                "أنتِ محظوظة، لأن الألوان الدافئة والباردة تناسبك بدرجة كبيرة."
        }

    },

    Olive: {

        en: {
            title: "🌿 Your Undertone is Olive",

            desc:
                "Earthy shades, olive greens, bronze, chocolate and muted colors perfectly complement your skin."
        },

        ar: {
            title: "🌿 الأندرتون الخاص بك زيتوني",

            desc:
                "الألوان الترابية والزيتونية والبرونزية والبني الشوكولاتة هي الأكثر جمالاً عليك."
        }

    }

};

// ========================================
// QUESTION WEIGHT
// ========================================

function getQuestionWeight(index) {

    // Question 1 and Question 4 have 3 points

    return (index === 0 || index === 3) ? 3 : 1;

}

// ========================================
// LOAD QUESTION
// ========================================

function loadQuestion() {

    isResultShown = false;

    const questionEl =
        document.getElementById("question");

    const answersEl =
        document.getElementById("answers");

    const data = quizData[lang][currentQuestion];

    if (!data || !questionEl || !answersEl) return;

    questionEl.textContent = data.q;

    answersEl.innerHTML = "";

    // CREATE ANSWER BUTTONS

    Object.entries(data.a).forEach(([type, text]) => {

        const btn = document.createElement("button");

        btn.type = "button";

        btn.className = "answer-btn";

        btn.textContent = text;

        btn.addEventListener("click", () => {

            history.push(type);

            addScore(type);

            currentQuestion++;

            if (currentQuestion < quizData[lang].length) {

                loadQuestion();

            } else {

                showResult();

            }

        });

        answersEl.appendChild(btn);

    });

    // PREVIOUS BUTTON

    if (currentQuestion > 0) {

        const backBtn = document.createElement("button");

        backBtn.type = "button";

        backBtn.className = "back-btn";

        backBtn.textContent = pageTexts[lang].previous;

        backBtn.addEventListener("click", () => {

            currentQuestion--;

            const lastAnswer = history.pop();

            scores[lastAnswer] -= getQuestionWeight(currentQuestion);

            loadQuestion();

        });

        answersEl.appendChild(backBtn);

    }

}

// ========================================
// SCORE SYSTEM
// ========================================

function addScore(type) {

    scores[type] += getQuestionWeight(currentQuestion);

}

// ========================================
// GET WINNER
// ========================================

function getWinner() {

    const sorted = Object.entries(scores)
        .sort((a, b) => b[1] - a[1]);

    let winner = sorted[0][0];

    const second = sorted[1][0];

    const difference = sorted[0][1] - sorted[1][1];

    if (difference <= 1) {

        if (
            (winner === "Warm" && second === "Olive") ||
            (winner === "Olive" && second === "Warm")
        ) {

            winner = "Olive";

        }

        if (
            (winner === "Cool" && second === "Neutral") ||
            (winner === "Neutral" && second === "Cool")
        ) {

            winner = "Neutral";

        }

    }

    return winner;

}

// ========================================
// SHOW RESULT
// ========================================

function showResult() {

    isResultShown = true;

    const winner = getWinner();

    const result = resultsData[winner][lang];

    const t = pageTexts[lang];

    const featureContent =
        document.querySelector(".feature-content");

    if (!featureContent) return;

    featureContent.innerHTML = `

        <p class="eyebrow">
            ${t.resultEyebrow}
        </p>

        <div class="result-card">

            <h2>${result.title}</h2>

            <p>${result.desc}</p>

            <button
                type="button"
                id="restartBtn"
                class="action-btn">

                ${t.restart}

            </button>

            <a
                href="../index.html"
                class="action-btn"
                style="text-decoration:none;">

                ${t.home}

            </a>

        </div>

    `;

    // RESTART BUTTON

    const restartBtn = document.getElementById("restartBtn");
    if (restartBtn) {
        restartBtn.addEventListener("click", restartQuiz);
    }

}

// ========================================
// RESTART QUIZ
// ========================================

function restartQuiz() {

    isResultShown = false;

    scores = {
        Cool: 0,
        Warm: 0,
        Neutral: 0,
        Olive: 0
    };

    currentQuestion = 0;

    history = [];

    // RESTORE QUIZ CONTENT

    const featureContent =
        document.querySelector(".feature-content");

    if (!featureContent) return;

    featureContent.innerHTML = `

        <p class="eyebrow" id="quiz-eyebrow">
            ${pageTexts[lang].quiz}
        </p>

        <h3 id="question">
            Loading...
        </h3>

        <div id="answers" class="answers-grid"></div>

    `;

    loadQuestion();

}

// ========================================
// LANGUAGE & MENU EVENTS
// ========================================

document.addEventListener("click", (event) => {
    const langBtn = event.target.closest("#langBtn");
    if (langBtn) {
        lang = lang === "en" ? "ar" : "en";
        localStorage.setItem("siteLang", lang);
        updatePageLanguage();
        return;
    }

    const menuBtn = event.target.closest("#menuBtn");
    const nav = document.getElementById("mainNav") || document.getElementById("nav");
    if (menuBtn && nav) {
        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");
    }
});

// ========================================
// INITIALIZE
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    updatePageLanguage();

    loadQuestion();

});