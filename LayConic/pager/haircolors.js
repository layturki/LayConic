/* ========================================
   LAYCONIC — HAIR COLORS
======================================== */

let lang = localStorage.getItem("siteLang") || "en";

if (!["en", "ar"].includes(lang)) {
    lang = "en";
}

let selectedUndertone = null;

/* ========================================
   TRANSLATIONS
======================================== */

const translations = {

    en: {
        eyebrow: "THE HAIR EDIT",
        title: "Find Your Perfect Hair Color",
        description: "Discover hair shades that complement your skin undertone.",

        chooseLabel: "01 — CHOOSE YOUR UNDERTONE",
        chooseDescription: "Select your undertone to explore your recommended hair colors.",

        descriptions: {
            Cool: "Ashy and cool-toned shades.",
            Warm: "Golden, honey and copper shades.",
            Neutral: "Balanced shades between warm and cool.",
            Olive: "Rich, earthy and balanced shades."
        },

        view: "Explore shades",

        paletteEyebrow: "YOUR PERSONAL HAIR EDIT",

        paletteDescriptions: {
            Cool: "Cool, smoky and ash-based shades that complement cool undertones.",
            Warm: "Golden, caramel and copper shades that enhance warm undertones.",
            Neutral: "Versatile shades with a balanced mix of warm and cool tones.",
            Olive: "Rich brunette and soft warm shades selected for olive undertones."
        },

        groups: {
            light: "Light Shades",
            medium: "Medium Shades",
            dark: "Dark Shades"
        },

        subtitles: {
            light: "01 — LIGHT",
            medium: "02 — MEDIUM",
            dark: "03 — DARK"
        },

        note: "Your undertone is a starting point. Your natural hair color, hair condition and previous color treatments also affect the final result.",

        disclaimer: "Hair color inspiration, thoughtfully selected for your undertone.",

        close: "Close palette",

        nav: {
            test: "Find Your Undertone",
            porosity: "Hair Porosity",
            colors: "Color Palette",
            hair: "Hair Colors",
            makeup: "Makeup"
        },

        footer: "THE BEAUTY EDIT — MADE PERSONAL.",
        copyright: "© 2026 LAYCONIC"
    },

    ar: {
        eyebrow: "عالم ألوان الشعر",
        title: "اكتشفي لون الشعر المناسب لكِ",
        description: "اكتشفي درجات صبغات الشعر التي تتناغم مع الأندرتون الخاص ببشرتك.",

        chooseLabel: "01 — اختاري الأندرتون",
        chooseDescription: "اختاري الأندرتون الخاص بكِ لاستكشاف ألوان الشعر المناسبة.",

        descriptions: {
            Cool: "درجات باردة ورمادية.",
            Warm: "درجات ذهبية وعسلية ونحاسية.",
            Neutral: "درجات متوازنة بين الدافئة والباردة.",
            Olive: "درجات ترابية وغنية ومتوازنة."
        },

        view: "اكتشفي الألوان",

        paletteEyebrow: "لوحة ألوان شعرك",

        paletteDescriptions: {
            Cool: "درجات باردة ورمادية تناسب الأندرتون البارد.",
            Warm: "درجات ذهبية وكراميل ونحاسية تبرز جمال الأندرتون الدافئ.",
            Neutral: "درجات متنوعة تجمع بين الألوان الدافئة والباردة.",
            Olive: "درجات بنية غنية ودافئة وهادئة تناسب الأندرتون الزيتوني."
        },

        groups: {
            light: "الألوان الفاتحة",
            medium: "الألوان المتوسطة",
            dark: "الألوان الغامقة"
        },

        subtitles: {
            light: "01 — فاتح",
            medium: "02 — متوسط",
            dark: "03 — غامق"
        },

        note: "الأندرتون هو نقطة البداية فقط. لون شعرك الطبيعي وحالته والصبغات السابقة تؤثر أيضًا على النتيجة النهائية.",

        disclaimer: "إلهام لألوان الشعر، اختير بعناية ليناسب أندرتون بشرتك.",

        close: "إغلاق لوحة الألوان",

        nav: {
            test: "اختبار الأندرتون",
            porosity: "مسامية الشعر",
            colors: "لوحة الألوان",
            hair: "ألوان الشعر",
            makeup: "المكياج"
        },

        footer: "إصدار الجمال — تجربة شخصية لك.",
        copyright: "© 2026 LAYCONIC"
    }

};

/* ========================================
   HAIR COLOR DATA
   Each undertone has 12 shades
======================================== */

const hairPalettes = {

    Cool: {

        en: {
            title: "Cool Undertone",
            groups: {

                light: [
                    { name: "Icy Blonde", color: "#E8DDC9", code: "#E8DDC9" },
                    { name: "Platinum Blonde", color: "#D9D4CB", code: "#D9D4CB" },
                    { name: "Light Ash Blonde", color: "#B9AE9F", code: "#B9AE9F" },
                    { name: "Pearl Blonde", color: "#D8C8C8", code: "#D8C8C8" }
                ],

                medium: [
                    { name: "Mushroom Brown", color: "#82766F", code: "#82766F" },
                    { name: "Ash Brown", color: "#75645F", code: "#75645F" },
                    { name: "Cool Mocha", color: "#66534F", code: "#66534F" },
                    { name: "Smoky Beige Brown", color: "#96847C", code: "#96847C" }
                ],

                dark: [
                    { name: "Espresso Brown", color: "#342723", code: "#342723" },
                    { name: "Cool Dark Brown", color: "#40312F", code: "#40312F" },
                    { name: "Blue Black", color: "#171B25", code: "#171B25" },
                    { name: "Cool Burgundy", color: "#512B3E", code: "#512B3E" }
                ]
            }
        },

        ar: {
            title: "الأندرتون البارد",
            groups: {

                light: [
                    { name: "أشقر ثلجي", color: "#E8DDC9", code: "#E8DDC9" },
                    { name: "أشقر بلاتيني", color: "#D9D4CB", code: "#D9D4CB" },
                    { name: "أشقر رمادي فاتح", color: "#B9AE9F", code: "#B9AE9F" },
                    { name: "أشقر لؤلؤي", color: "#D8C8C8", code: "#D8C8C8" }
                ],

                medium: [
                    { name: "بني مشروم", color: "#82766F", code: "#82766F" },
                    { name: "بني رمادي", color: "#75645F", code: "#75645F" },
                    { name: "موكا بارد", color: "#66534F", code: "#66534F" },
                    { name: "بني بيج دخاني", color: "#96847C", code: "#96847C" }
                ],

                dark: [
                    { name: "بني إسبريسو", color: "#342723", code: "#342723" },
                    { name: "بني غامق بارد", color: "#40312F", code: "#40312F" },
                    { name: "أسود مزرق", color: "#171B25", code: "#171B25" },
                    { name: "برغندي بارد", color: "#512B3E", code: "#512B3E" }
                ]
            }
        }
    },

    Warm: {

        en: {
            title: "Warm Undertone",
            groups: {

                light: [
                    { name: "Golden Blonde", color: "#E5C17B", code: "#E5C17B" },
                    { name: "Honey Blonde", color: "#D6A65D", code: "#D6A65D" },
                    { name: "Butterscotch Blonde", color: "#C99B56", code: "#C99B56" },
                    { name: "Warm Beige Blonde", color: "#D5B58C", code: "#D5B58C" }
                ],

                medium: [
                    { name: "Caramel Brown", color: "#A66D3F", code: "#A66D3F" },
                    { name: "Golden Brown", color: "#946037", code: "#946037" },
                    { name: "Copper Brown", color: "#A65D3C", code: "#A65D3C" },
                    { name: "Cinnamon Brown", color: "#98583C", code: "#98583C" }
                ],

                dark: [
                    { name: "Warm Chocolate", color: "#593728", code: "#593728" },
                    { name: "Chestnut Brown", color: "#70432D", code: "#70432D" },
                    { name: "Copper Auburn", color: "#8C422C", code: "#8C422C" },
                    { name: "Warm Mahogany", color: "#65352C", code: "#65352C" }
                ]
            }
        },

        ar: {
            title: "الأندرتون الدافئ",
            groups: {

                light: [
                    { name: "أشقر ذهبي", color: "#E5C17B", code: "#E5C17B" },
                    { name: "أشقر عسلي", color: "#D6A65D", code: "#D6A65D" },
                    { name: "أشقر توفي", color: "#C99B56", code: "#C99B56" },
                    { name: "أشقر بيج دافئ", color: "#D5B58C", code: "#D5B58C" }
                ],

                medium: [
                    { name: "بني كراميل", color: "#A66D3F", code: "#A66D3F" },
                    { name: "بني ذهبي", color: "#946037", code: "#946037" },
                    { name: "بني نحاسي", color: "#A65D3C", code: "#A65D3C" },
                    { name: "بني قرفة", color: "#98583C", code: "#98583C" }
                ],

                dark: [
                    { name: "بني شوكولاتة دافئ", color: "#593728", code: "#593728" },
                    { name: "بني كستنائي", color: "#70432D", code: "#70432D" },
                    { name: "أوبورن نحاسي", color: "#8C422C", code: "#8C422C" },
                    { name: "ماهوجني دافئ", color: "#65352C", code: "#65352C" }
                ]
            }
        }
    },

    Neutral: {

        en: {
            title: "Neutral Undertone",
            groups: {

                light: [
                    { name: "Champagne Blonde", color: "#E0CBA8", code: "#E0CBA8" },
                    { name: "Beige Blonde", color: "#CBB797", code: "#CBB797" },
                    { name: "Cream Blonde", color: "#E6D4B5", code: "#E6D4B5" },
                    { name: "Soft Bronde", color: "#B99A78", code: "#B99A78" }
                ],

                medium: [
                    { name: "Classic Light Brown", color: "#98745A", code: "#98745A" },
                    { name: "Neutral Mocha", color: "#765746", code: "#765746" },
                    { name: "Mushroom Beige", color: "#968477", code: "#968477" },
                    { name: "Soft Chestnut", color: "#875B45", code: "#875B45" }
                ],

                dark: [
                    { name: "Rich Chocolate", color: "#4C3028", code: "#4C3028" },
                    { name: "Neutral Espresso", color: "#392B27", code: "#392B27" },
                    { name: "Soft Black", color: "#292321", code: "#292321" },
                    { name: "Balanced Auburn", color: "#754337", code: "#754337" }
                ]
            }
        },

        ar: {
            title: "الأندرتون المحايد",
            groups: {

                light: [
                    { name: "أشقر شامبانيا", color: "#E0CBA8", code: "#E0CBA8" },
                    { name: "أشقر بيج", color: "#CBB797", code: "#CBB797" },
                    { name: "أشقر كريمي", color: "#E6D4B5", code: "#E6D4B5" },
                    { name: "بروند ناعم", color: "#B99A78", code: "#B99A78" }
                ],

                medium: [
                    { name: "بني فاتح كلاسيكي", color: "#98745A", code: "#98745A" },
                    { name: "موكا محايد", color: "#765746", code: "#765746" },
                    { name: "بيج مشروم", color: "#968477", code: "#968477" },
                    { name: "كستنائي ناعم", color: "#875B45", code: "#875B45" }
                ],

                dark: [
                    { name: "شوكولاتة غنية", color: "#4C3028", code: "#4C3028" },
                    { name: "إسبريسو محايد", color: "#392B27", code: "#392B27" },
                    { name: "أسود ناعم", color: "#292321", code: "#292321" },
                    { name: "أوبورن متوازن", color: "#754337", code: "#754337" }
                ]
            }
        }
    },

    Olive: {

        en: {
            title: "Olive Undertone",
            groups: {

                light: [
                    { name: "Soft Honey Blonde", color: "#C9A46F", code: "#C9A46F" },
                    { name: "Beige Caramel", color: "#C09A70", code: "#C09A70" },
                    { name: "Muted Golden Blonde", color: "#BFA06F", code: "#BFA06F" },
                    { name: "Warm Bronde", color: "#A9855D", code: "#A9855D" }
                ],

                medium: [
                    { name: "Caramel Brown", color: "#956541", code: "#956541" },
                    { name: "Toffee Brown", color: "#80563A", code: "#80563A" },
                    { name: "Warm Mushroom Brown", color: "#78665A", code: "#78665A" },
                    { name: "Cinnamon Mocha", color: "#80513D", code: "#80513D" }
                ],

                dark: [
                    { name: "Dark Chocolate", color: "#493026", code: "#493026" },
                    { name: "Rich Espresso", color: "#30221D", code: "#30221D" },
                    { name: "Soft Warm Black", color: "#30251F", code: "#30251F" },
                    { name: "Deep Mahogany", color: "#60352C", code: "#60352C" }
                ]
            }
        },

        ar: {
            title: "الأندرتون الزيتوني",
            groups: {

                light: [
                    { name: "أشقر عسلي هادئ", color: "#C9A46F", code: "#C9A46F" },
                    { name: "كراميل بيج", color: "#C09A70", code: "#C09A70" },
                    { name: "أشقر ذهبي مطفأ", color: "#BFA06F", code: "#BFA06F" },
                    { name: "بروند دافئ", color: "#A9855D", code: "#A9855D" }
                ],

                medium: [
                    { name: "بني كراميل", color: "#956541", code: "#956541" },
                    { name: "بني توفي", color: "#80563A", code: "#80563A" },
                    { name: "بني مشروم دافئ", color: "#78665A", code: "#78665A" },
                    { name: "موكا بالقرفة", color: "#80513D", code: "#80513D" }
                ],

                dark: [
                    { name: "شوكولاتة داكنة", color: "#493026", code: "#493026" },
                    { name: "إسبريسو غني", color: "#30221D", code: "#30221D" },
                    { name: "أسود دافئ ناعم", color: "#30251F", code: "#30251F" },
                    { name: "ماهوجني عميق", color: "#60352C", code: "#60352C" }
                ]
            }
        }
    }

};

function setTextSafe(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) {
        el.textContent = value;
    }
}

/* ========================================
   CHANGE LANGUAGE
======================================== */

function setLanguage() {

    const t = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("lang-ar", lang === "ar");

    document.title = lang === "ar"
        ? "ألوان الشعر | Layconic"
        : "Hair Colors | Layconic";

    setTextSafe("pageEyebrow", t.eyebrow);
    setTextSafe("pageTitle", t.title);
    setTextSafe("pageDescription", t.description);

    setTextSafe("chooseLabel", t.chooseLabel);
    setTextSafe("chooseDescription", t.chooseDescription);

    setTextSafe("coolDescription", t.descriptions.Cool);
    setTextSafe("warmDescription", t.descriptions.Warm);
    setTextSafe("neutralDescription", t.descriptions.Neutral);
    setTextSafe("oliveDescription", t.descriptions.Olive);

    const coolView = document.getElementById("coolView");
    const warmView = document.getElementById("warmView");
    const neutralView = document.getElementById("neutralView");
    const oliveView = document.getElementById("oliveView");

    if (coolView) coolView.innerHTML = `${t.view} <span>↗</span>`;
    if (warmView) warmView.innerHTML = `${t.view} <span>↗</span>`;
    if (neutralView) neutralView.innerHTML = `${t.view} <span>↗</span>`;
    if (oliveView) oliveView.innerHTML = `${t.view} <span>↗</span>`;

    setTextSafe("lightTitle", t.groups.light);
    setTextSafe("mediumTitle", t.groups.medium);
    setTextSafe("darkTitle", t.groups.dark);

    setTextSafe("lightSubtitle", t.subtitles.light);
    setTextSafe("mediumSubtitle", t.subtitles.medium);
    setTextSafe("darkSubtitle", t.subtitles.dark);

    setTextSafe("hairNote", t.note);
    setTextSafe("disclaimerText", t.disclaimer);
    setTextSafe("footer-text", t.footer);
    setTextSafe("copyright-text", t.copyright);

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
        langBtn.textContent = lang === "ar" ? "E" : "ع";
    }

    const navMap = [
        ["link-test", "nav-test", t.nav.test],
        ["link-porosity", "nav-porosity", t.nav.porosity],
        ["link-palette", "nav-colors", t.nav.colors],
        ["link-hair", "nav-hair", t.nav.hair],
        ["link-products", "nav-makeup", t.nav.makeup]
    ];

    navMap.forEach(([primaryId, legacyId, label]) => {
        const el = document.getElementById(primaryId) || document.getElementById(legacyId);
        if (el) el.textContent = label;
    });

    if (selectedUndertone) {
        showPalette(selectedUndertone, false);
    }
}

/* ========================================
   CREATE COLOR CARDS
======================================== */

function createColorCard(color) {

    const card = document.createElement("article");
    card.className = "hair-color-card";

    const preview = document.createElement("div");
    preview.className = "hair-color-preview";
    preview.style.background = `
        linear-gradient(
            145deg,
            ${color.color},
            ${color.color} 65%,
            rgba(0,0,0,0.22)
        )
    `;

    const name = document.createElement("h4");
    name.textContent = color.name;

    const code = document.createElement("span");
    code.textContent = color.code;

    card.appendChild(preview);
    card.appendChild(name);
    card.appendChild(code);

    return card;
}

/* ========================================
   SHOW PALETTE
======================================== */

function showPalette(type, shouldScroll = true) {

    const paletteSection = document.getElementById("paletteSection");
    if (!paletteSection) return;

    const palette = hairPalettes[type][lang];
    const t = translations[lang];

    selectedUndertone = type;

    setTextSafe("paletteTitle", palette.title);
    setTextSafe("paletteDescription", t.paletteDescriptions[type]);
    setTextSafe("paletteEyebrow", t.paletteEyebrow);

    const groups = {
        light: document.getElementById("lightColors"),
        medium: document.getElementById("mediumColors"),
        dark: document.getElementById("darkColors")
    };

    Object.keys(groups).forEach(group => {
        if (!groups[group]) return;
        groups[group].innerHTML = "";
        palette.groups[group].forEach(color => {
            groups[group].appendChild(createColorCard(color));
        });
    });

    document.querySelectorAll(".undertone-card").forEach(card => {
        const isMatch = card.dataset.undertone === type;
        card.classList.toggle("active", isMatch);
        card.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    paletteSection.hidden = false;

    requestAnimationFrame(() => {
        paletteSection.classList.add("visible");
        if (shouldScroll) {
            paletteSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

/* ========================================
   CLOSE PALETTE
======================================== */

function closePalette() {

    const paletteSection = document.getElementById("paletteSection");
    if (!paletteSection) return;

    paletteSection.classList.remove("visible");
    paletteSection.hidden = true;
    selectedUndertone = null;

    document.querySelectorAll(".undertone-card").forEach(card => {
        card.classList.remove("active");
        card.setAttribute("aria-pressed", "false");
    });
}

/* ========================================
   INITIALIZE
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    setLanguage();

    document.querySelectorAll(".undertone-card").forEach(card => {
        card.setAttribute("aria-pressed", "false");
        card.addEventListener("click", () => {
            const type = card.dataset.undertone;
            if (selectedUndertone === type) {
                closePalette();
                return;
            }
            showPalette(type, true);
        });
    });

    const closeBtn = document.getElementById("closePalette");
    if (closeBtn) {
        closeBtn.addEventListener("click", closePalette);
    }

    document.addEventListener("click", event => {
        const clickedLang = event.target.closest("#langBtn");
        if (clickedLang) {
            lang = lang === "ar" ? "en" : "ar";
            localStorage.setItem("siteLang", lang);
            setLanguage();
            return;
        }

        const menuBtn = document.getElementById("menuBtn");
        const nav = document.getElementById("mainNav") || document.getElementById("nav");
        const clickedMenu = event.target.closest("#menuBtn");

        if (clickedMenu && menuBtn && nav) {
            nav.classList.toggle("active");
            menuBtn.classList.toggle("active");
            return;
        }

        if (
            nav &&
            menuBtn &&
            !nav.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            nav.classList.remove("active");
            menuBtn.classList.remove("active");
        }
    });

});