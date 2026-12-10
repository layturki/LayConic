const body = document.body;
const STORAGE_KEY = "siteLang";

// =======================================
// TRANSLATIONS
// =======================================

const translations = {

    en: {

        // =========================
        // NAVIGATION
        // =========================

        "link-test":
            "Undertone Test",

        "link-colors":
            "Undertone Colors",

        "link-porosity":
            "Hair Porosity Test",

        "link-palette":
            "Color Palette",

        "link-hair":
            "Hair Colors",

        "link-makeup":
            "Undertone Makeup",


        // =========================
        // HOME
        // =========================

        "card-title":
            "Discover Your Undertone",

        "card-text":
            "Our website helps you discover the secret behind your natural beauty. We analyze undertones and help you choose the perfect colors for your skin, hair, and makeup to enhance your real glow.",


        // =========================
        // HAIR COLORS PAGE
        // =========================

        "pageTitle":
            "Hair Colors For Your Undertone",

        "pageDescription":
            "Discover hair colors that complement your natural undertone.",


        "coolDescription":
            "Cool and ash-based hair colors.",

        "warmDescription":
            "Golden and warm hair colors.",

        "neutralDescription":
            "A balance between warm and cool shades.",

        "oliveDescription":
            "Muted, earthy and rich hair colors.",


        "coolView":
            "View Hair Colors ↓",

        "warmView":
            "View Hair Colors ↓",

        "neutralView":
            "View Hair Colors ↓",

        "oliveView":
            "View Hair Colors ↓"

    },


    // =======================================
    // ARABIC
    // =======================================

    ar: {

        // =========================
        // NAVIGATION
        // =========================

        "link-test":
            "اختبار الأندرتون",

        "link-colors":
            "ألوان الأندرتون",

        "link-porosity":
            "اختبار مسامية الشعر",

        "link-palette":
            "لوحة الألوان",

        "link-hair":
            "ألوان الشعر",

        "link-makeup":
            "مكياج الأندرتون",


        // =========================
        // HOME
        // =========================

        "card-title":
            "اكتشف الأندرتون الخاص بك",

        "card-text":
            "موقعنا يساعدك على اكتشاف سر جمالك الطبيعي. نحن نحلل الأندرتون ونساعدك في اختيار الألوان المناسبة لبشرتك وشعرك ومكياجك لإبراز جمالك الحقيقي.",


        // =========================
        // HAIR COLORS PAGE
        // =========================

        "pageTitle":
            "ألوان الشعر المناسبة لأندرتون بشرتك",

        "pageDescription":
            "اكتشفي ألوان الشعر التي تتناسب مع أندرتون بشرتك.",


        "coolDescription":
            "ألوان شعر باردة ورمادية.",

        "warmDescription":
            "ألوان شعر ذهبية ودافئة.",

        "neutralDescription":
            "توازن بين الألوان الدافئة والباردة.",

        "oliveDescription":
            "ألوان هادئة وترابية وغنية.",


        "coolView":
            "شاهدي ألوان الشعر ↓",

        "warmView":
            "شاهدي ألوان الشعر ↓",

        "neutralView":
            "شاهدي ألوان الشعر ↓",

        "oliveView":
            "شاهدي ألوان الشعر ↓"

    }

};


// =======================================
// SWITCH LANGUAGE
// =======================================

function switchLang(lang) {
    const normalized = lang === "ar" ? "ar" : "en";
    const isAr = normalized === "ar";

    document.documentElement.classList.toggle("lang-ar", isAr);
    document.documentElement.classList.toggle("lang-en", !isAr);
    document.documentElement.lang = normalized;
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    if (body) {
        body.classList.toggle("lang-ar", isAr);
        body.classList.toggle("lang-en", !isAr);
    }

    Object.keys(translations[normalized]).forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = translations[normalized][id];
        }
    });

    const btn = document.getElementById("langBtn");
    if (btn) {
        btn.textContent = isAr ? "E" : "ع";
    }

    localStorage.setItem(STORAGE_KEY, normalized);
    localStorage.setItem("lang", normalized);
}


// =======================================
// LANGUAGE BUTTON (EVENT DELEGATION)
// =======================================

document.addEventListener("click", event => {
    const clickedLang = event.target.closest("#langBtn");
    if (!clickedLang) return;

    const current =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("lang") ||
        document.documentElement.lang ||
        "en";

    const next = current === "ar" ? "en" : "ar";
    switchLang(next);
});


// =======================================
// INITIAL LANGUAGE
// =======================================

window.addEventListener("DOMContentLoaded", () => {
    const saved =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("lang") ||
        "en";
    switchLang(saved);
});