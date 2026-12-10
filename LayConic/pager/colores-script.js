/* =========================================
   LAYCONIC — COLOR PALETTE
========================================= */

// =========================================
// 1. ELEMENTS
// =========================================

const paletteSection = document.getElementById("paletteSection");

const paletteTitle = document.getElementById("paletteTitle");
const paletteDescription = document.getElementById("paletteDescription");

const lightColors = document.getElementById("lightColors");
const mediumColors = document.getElementById("mediumColors");
const darkColors = document.getElementById("darkColors");

const backToUndertones = document.getElementById("backToUndertones");

let lang = localStorage.getItem("siteLang") || "ar";
let selectedUndertone = null;

// =========================================
// 2. TRANSLATIONS
// =========================================

const translations = {

    ar: {

        docTitle: "ألوان الأندرتون | Layconic",

        nav: {
            "link-test": "اختبار الأندرتون",
            "link-porosity": "مسامية الشعر",
            "link-products": "المكياج",
            "link-palette": "لوحة الألوان",
            "link-hair": "ألوان الشعر"
        },

        pageTitle: "ألوان الأندرتون",
        pageDescription: "اكتشفي الألوان التي تبرز جمالك وتنسجم مع أندرتون بشرتك.",

        chooseLabel: "DISCOVER YOUR COLORS",
        chooseTitle: "اختاري الأندرتون الخاص بك",
        chooseDescription: "اختاري نوع الأندرتون لعرض لوحة الألوان المناسبة لك.",

        coolTitle: "الأندرتون البارد",
        coolDescription: "ألوان ناعمة وباردة وألوان الجواهر.",
        coolButton: "اكتشفي الألوان ↗",

        warmTitle: "الأندرتون الدافئ",
        warmDescription: "ألوان ذهبية ودافئة وترابية.",
        warmButton: "اكتشفي الألوان ↗",

        neutralTitle: "الأندرتون المحايد",
        neutralDescription: "مزيج متوازن من الألوان الدافئة والباردة.",
        neutralButton: "اكتشفي الألوان ↗",

        oliveTitle: "الأندرتون الزيتوني",
        oliveDescription: "ألوان هادئة وترابية ومائلة للأخضر.",
        oliveButton: "اكتشفي الألوان ↗",

        paletteEyebrow: "YOUR PERSONAL COLOR PALETTE",

        lightTitle: "الألوان الفاتحة",
        lightDescription: "درجات ناعمة وفاتحة تناسب إطلالاتك اليومية.",

        mediumTitle: "الألوان المتوسطة",
        mediumDescription: "درجات متوازنة تضيف لمسة جميلة لإطلالتك.",

        darkTitle: "الألوان الغامقة",
        darkDescription: "درجات عميقة وغنية لإطلالة أكثر وضوحاً.",

        backText: "اختاري أندرتون آخر",

        footerText: "THE BEAUTY EDIT — FIND YOUR COLORS",

        currency: "الدرجة"
    },

    en: {

        docTitle: "Undertone Colors | Layconic",

        nav: {
            "link-test": "Find Your Undertone",
            "link-porosity": "Hair Porosity",
            "link-products": "Makeup",
            "link-palette": "Color Palette",
            "link-hair": "Hair Colors"
        },

        pageTitle: "Undertone Color Guide",
        pageDescription: "Discover colors that enhance your natural beauty and complement your undertone.",

        chooseLabel: "DISCOVER YOUR COLORS",
        chooseTitle: "Choose Your Undertone",
        chooseDescription: "Select your undertone to discover your personal color palette.",

        coolTitle: "Cool Undertone",
        coolDescription: "Soft cool shades and beautiful jewel tones.",
        coolButton: "Explore Colors ↗",

        warmTitle: "Warm Undertone",
        warmDescription: "Golden, warm and earthy colors.",
        warmButton: "Explore Colors ↗",

        neutralTitle: "Neutral Undertone",
        neutralDescription: "A balanced mix of warm and cool colors.",
        neutralButton: "Explore Colors ↗",

        oliveTitle: "Olive Undertone",
        oliveDescription: "Muted, earthy and green-based colors.",
        oliveButton: "Explore Colors ↗",

        paletteEyebrow: "YOUR PERSONAL COLOR PALETTE",

        lightTitle: "Light Colors",
        lightDescription: "Soft and light shades for everyday looks.",

        mediumTitle: "Medium Colors",
        mediumDescription: "Balanced shades to complement your style.",

        darkTitle: "Deep & Dark Colors",
        darkDescription: "Rich and deep shades for a more defined look.",

        backText: "Choose Another Undertone",

        footerText: "THE BEAUTY EDIT — FIND YOUR COLORS",

        currency: "Shade"
    }

};

// =========================================
// 3. COLOR PALETTE DATA
// =========================================

const palettes = {

    // -------------------------------------
    // COOL
    // -------------------------------------

    Cool: {

        ar: {
            title: "لوحة ألوان الأندرتون البارد",
            description: "تليق بك الدرجات الباردة والوردية وألوان الجواهر. هذه الألوان تساعد على إبراز جمال الأندرتون البارد.",

            light: [
                { name: "وردي ثلجي", hex: "#F3DDE5" },
                { name: "لافندر فاتح", hex: "#D8C7EA" },
                { name: "أزرق بودري", hex: "#C6D9EA" },
                { name: "وردي باهت", hex: "#E8BFCB" }
            ],

            medium: [
                { name: "موف", hex: "#A4778B" },
                { name: "وردي غباري", hex: "#C28E9D" },
                { name: "أزرق ملكي", hex: "#496A9C" },
                { name: "توتي", hex: "#994B75" }
            ],

            dark: [
                { name: "عنابي", hex: "#702B40" },
                { name: "أزرق ليلي", hex: "#263B62" },
                { name: "برقوقي", hex: "#59304F" },
                { name: "زمردي بارد", hex: "#27675C" }
            ]
        },

        en: {
            title: "Cool Undertone Color Palette",
            description: "Cool pinks, soft purples and jewel tones beautifully complement cool undertones.",

            light: [
                { name: "Icy Pink", hex: "#F3DDE5" },
                { name: "Light Lavender", hex: "#D8C7EA" },
                { name: "Powder Blue", hex: "#C6D9EA" },
                { name: "Pale Pink", hex: "#E8BFCB" }
            ],

            medium: [
                { name: "Mauve", hex: "#A4778B" },
                { name: "Dusty Rose", hex: "#C28E9D" },
                { name: "Royal Blue", hex: "#496A9C" },
                { name: "Berry", hex: "#994B75" }
            ],

            dark: [
                { name: "Burgundy", hex: "#702B40" },
                { name: "Midnight Blue", hex: "#263B62" },
                { name: "Plum", hex: "#59304F" },
                { name: "Cool Emerald", hex: "#27675C" }
            ]
        }
    },

    // -------------------------------------
    // WARM
    // -------------------------------------

    Warm: {

        ar: {
            title: "لوحة ألوان الأندرتون الدافئ",
            description: "الألوان الذهبية والخوخية والترابية تبرز إشراقة الأندرتون الدافئ وتنسجم معه.",

            light: [
                { name: "عاجي دافئ", hex: "#F5E6C8" },
                { name: "خوخي فاتح", hex: "#FFD4B5" },
                { name: "بيج ذهبي", hex: "#E8C69A" },
                { name: "أصفر زبدي", hex: "#F2E0A2" }
            ],

            medium: [
                { name: "مرجاني", hex: "#E88B67" },
                { name: "جملي", hex: "#C19A6B" },
                { name: "خردلي", hex: "#D4A017" },
                { name: "تيراكوتا", hex: "#C65D3B" }
            ],

            dark: [
                { name: "بني شوكولاتة", hex: "#70452B" },
                { name: "صدئي", hex: "#9E492F" },
                { name: "زيتي دافئ", hex: "#77743A" },
                { name: "برتقالي محروق", hex: "#B94F27" }
            ]
        },

        en: {
            title: "Warm Undertone Color Palette",
            description: "Golden, peachy and earthy shades enhance the natural glow of warm undertones.",

            light: [
                { name: "Warm Ivory", hex: "#F5E6C8" },
                { name: "Light Peach", hex: "#FFD4B5" },
                { name: "Golden Beige", hex: "#E8C69A" },
                { name: "Butter Yellow", hex: "#F2E0A2" }
            ],

            medium: [
                { name: "Coral", hex: "#E88B67" },
                { name: "Camel", hex: "#C19A6B" },
                { name: "Mustard", hex: "#D4A017" },
                { name: "Terracotta", hex: "#C65D3B" }
            ],

            dark: [
                { name: "Chocolate Brown", hex: "#70452B" },
                { name: "Rust", hex: "#9E492F" },
                { name: "Warm Olive", hex: "#77743A" },
                { name: "Burnt Orange", hex: "#B94F27" }
            ]
        }
    },

    // -------------------------------------
    // NEUTRAL
    // -------------------------------------

    Neutral: {

        ar: {
            title: "لوحة ألوان الأندرتون المحايد",
            description: "الأندرتون المحايد يتميز بمرونته. يناسبه مزيج من الألوان الهادئة والدافئة والباردة.",

            light: [
                { name: "كريمي", hex: "#F4E8D8" },
                { name: "وردي ناعم", hex: "#E8C5CC" },
                { name: "بيج فاتح", hex: "#E5D0B8" },
                { name: "أزرق ناعم", hex: "#C2D4E5" }
            ],

            medium: [
                { name: "وردي معتدل", hex: "#C08081" },
                { name: "أخضر مريمي", hex: "#A8B5A2" },
                { name: "تركوازي", hex: "#579A98" },
                { name: "موف", hex: "#A4778B" }
            ],

            dark: [
                { name: "أحمر كلاسيكي", hex: "#A8323E" },
                { name: "بني كاكاو", hex: "#765447" },
                { name: "أزرق داكن", hex: "#344B68" },
                { name: "أخضر غامق", hex: "#355C50" }
            ]
        },

        en: {
            title: "Neutral Undertone Color Palette",
            description: "Neutral undertones are versatile and suit a balanced mix of warm, cool and muted shades.",

            light: [
                { name: "Cream", hex: "#F4E8D8" },
                { name: "Soft Pink", hex: "#E8C5CC" },
                { name: "Light Beige", hex: "#E5D0B8" },
                { name: "Soft Blue", hex: "#C2D4E5" }
            ],

            medium: [
                { name: "Rose", hex: "#C08081" },
                { name: "Sage Green", hex: "#A8B5A2" },
                { name: "Teal", hex: "#579A98" },
                { name: "Mauve", hex: "#A4778B" }
            ],

            dark: [
                { name: "Classic Red", hex: "#A8323E" },
                { name: "Cocoa Brown", hex: "#765447" },
                { name: "Deep Blue", hex: "#344B68" },
                { name: "Deep Green", hex: "#355C50" }
            ]
        }
    },

    // -------------------------------------
    // OLIVE
    // -------------------------------------

    Olive: {

        ar: {
            title: "لوحة ألوان الأندرتون الزيتوني",
            description: "الألوان الترابية والهادئة والأخضر المائل للرمادي تبرز جمال الأندرتون الزيتوني.",

            light: [
                { name: "بيج رملي", hex: "#E6D5B8" },
                { name: "كريمي", hex: "#F1E6D0" },
                { name: "أخضر مريمي فاتح", hex: "#C1C8AD" },
                { name: "خوخي ترابي", hex: "#DDB49B" }
            ],

            medium: [
                { name: "أخضر زيتوني", hex: "#85834A" },
                { name: "جملي", hex: "#C19A6B" },
                { name: "تيراكوتا هادئ", hex: "#B66E58" },
                { name: "أخضر مريمي", hex: "#929C7B" }
            ],

            dark: [
                { name: "بني شوكولاتة", hex: "#5C4033" },
                { name: "أخضر غابة", hex: "#40543D" },
                { name: "بني قهوة", hex: "#49352A" },
                { name: "عنابي ترابي", hex: "#713E45" }
            ]
        },

        en: {
            title: "Olive Undertone Color Palette",
            description: "Muted earthy shades and soft greens beautifully complement olive undertones.",

            light: [
                { name: "Sand Beige", hex: "#E6D5B8" },
                { name: "Cream", hex: "#F1E6D0" },
                { name: "Light Sage", hex: "#C1C8AD" },
                { name: "Earthy Peach", hex: "#DDB49B" }
            ],

            medium: [
                { name: "Olive Green", hex: "#85834A" },
                { name: "Camel", hex: "#C19A6B" },
                { name: "Muted Terracotta", hex: "#B66E58" },
                { name: "Sage Green", hex: "#929C7B" }
            ],

            dark: [
                { name: "Chocolate Brown", hex: "#5C4033" },
                { name: "Forest Green", hex: "#40543D" },
                { name: "Coffee Brown", hex: "#49352A" },
                { name: "Earthy Burgundy", hex: "#713E45" }
            ]
        }
    }

};

// =========================================
// 4. LANGUAGE FUNCTION
// =========================================

function updatePageLanguage() {

    const t = translations[lang] || translations.ar;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.title = t.docTitle;

    const currentLangBtn = document.getElementById("langBtn");
    if (currentLangBtn) {
        currentLangBtn.textContent = lang === "ar" ? "E" : "ع";
    }

    if (t.nav) {
        Object.entries(t.nav).forEach(([id, label]) => {
            const linkEl = document.getElementById(id);
            if (linkEl) linkEl.textContent = label;
        });
    }

    Object.keys(t).forEach(key => {
        if (key === "nav" || key === "docTitle") return;
        const element = document.getElementById(key);
        if (element) {
            element.textContent = t[key];
        }
    });

    if (selectedUndertone) {
        displayPalette(selectedUndertone);
    }

}

function toggleLanguage() {

    lang = lang === "ar" ? "en" : "ar";

    localStorage.setItem("siteLang", lang);

    updatePageLanguage();

}

// =========================================
// 5. COLOR CARD CREATION
// =========================================

function createColorCards(colors) {

    return colors.map(color => {

        return `
            <article class="color-card">

                <div
                    class="color-swatch"
                    style="background-color: ${color.hex};"
                    title="${color.hex}">
                </div>

                <h4>${color.name}</h4>

                <span>${color.hex}</span>

            </article>
        `;

    }).join("");

}

// =========================================
// 6. DISPLAY PALETTE
// =========================================

function displayPalette(type) {

    const data = palettes[type][lang];
    const t = translations[lang];

    if (!data) return;

    selectedUndertone = type;

    if (paletteTitle) paletteTitle.textContent = data.title;
    if (paletteDescription) paletteDescription.textContent = data.description;

    if (lightColors) lightColors.innerHTML = createColorCards(data.light);
    if (mediumColors) mediumColors.innerHTML = createColorCards(data.medium);
    if (darkColors) darkColors.innerHTML = createColorCards(data.dark);

    document.querySelectorAll(".undertone-card").forEach(card => {

        card.classList.toggle(
            "active",
            card.dataset.undertone === type
        );

    });

    const eyebrowEl = document.getElementById("paletteEyebrow");
    const lightTitleEl = document.getElementById("lightTitle");
    const lightDescEl = document.getElementById("lightDescription");
    const mediumTitleEl = document.getElementById("mediumTitle");
    const mediumDescEl = document.getElementById("mediumDescription");
    const darkTitleEl = document.getElementById("darkTitle");
    const darkDescEl = document.getElementById("darkDescription");

    if (eyebrowEl) eyebrowEl.textContent = t.paletteEyebrow;
    if (lightTitleEl) lightTitleEl.textContent = t.lightTitle;
    if (lightDescEl) lightDescEl.textContent = t.lightDescription;
    if (mediumTitleEl) mediumTitleEl.textContent = t.mediumTitle;
    if (mediumDescEl) mediumDescEl.textContent = t.mediumDescription;
    if (darkTitleEl) darkTitleEl.textContent = t.darkTitle;
    if (darkDescEl) darkDescEl.textContent = t.darkDescription;

    if (paletteSection) {
        paletteSection.classList.remove("hidden");
    }

}

// =========================================
// 7. UNDERTONE SELECTION
// =========================================

document.querySelectorAll(".undertone-card").forEach(card => {

    card.addEventListener("click", () => {

        const type = card.dataset.undertone;

        displayPalette(type);

        if (paletteSection) {
            paletteSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

// =========================================
// 8. BACK TO UNDERTONES
// =========================================

if (backToUndertones) {
    backToUndertones.addEventListener("click", () => {

        selectedUndertone = null;

        if (paletteSection) {
            paletteSection.classList.add("hidden");
        }

        document.querySelectorAll(".undertone-card").forEach(card => {
            card.classList.remove("active");
        });

        const section = document.querySelector(".undertone-section");
        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });
}

// =========================================
// 9. MOBILE MENU & LANGUAGE DELEGATION
// =========================================

document.addEventListener("click", event => {
    const clickedLang = event.target.closest("#langBtn");
    if (clickedLang) {
        toggleLanguage();
        return;
    }

    const currentMenuBtn = document.getElementById("menuBtn");
    const currentNav = document.getElementById("mainNav") || document.getElementById("nav");
    const clickedMenu = event.target.closest("#menuBtn");

    if (clickedMenu && currentMenuBtn && currentNav) {
        event.stopPropagation();
        currentNav.classList.toggle("open");
        currentNav.classList.toggle("active");
        currentMenuBtn.classList.toggle("active");
        return;
    }

    if (
        currentNav &&
        currentMenuBtn &&
        !currentNav.contains(event.target) &&
        !currentMenuBtn.contains(event.target)
    ) {
        currentNav.classList.remove("open");
        currentNav.classList.remove("active");
        currentMenuBtn.classList.remove("active");
    }
});

// =========================================
// 10. INITIALIZATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {
    updatePageLanguage();
});

updatePageLanguage();