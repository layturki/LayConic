// ========================================
// LAYCONIC — COMPLETE TRANSLATION SYSTEM
// ========================================

let lang = localStorage.getItem("siteLang") || "ar";

// ========================================
// TRANSLATION DATA
// ========================================

const texts = {

    en: {

        // HERO
        cardTitle: "Beauty begins<br><em>with knowing you.</em>",
        cardText: "Discover the tones, colors and beauty choices that feel naturally yours.",
        heroKicker: "A MORE PERSONAL KIND OF BEAUTY",
        undertoneBtn: "Discover your undertone",
        porosityBtn: "Explore hair porosity",
        heroIndex: "THE ART OF YOU",
        imageCaption: "BEAUTY, WITH INTENTION.",
        verticalNote: "LAYCONIC JOURNAL — EST. 2026",

        // HEADER
        testUndertone: "Find Your Undertone",
        testPorosity: "Hair Porosity",
        products: "Makeup",
        palette: "Color Palette",
        hair: "Hair Colors",
        ai: "AI Assistant ",

        // INTRO
        introStrip: "YOUR FEATURES. YOUR COLORS. YOUR SIGNATURE.",

        // UNDERTONE SECTION
        undertoneEyebrow: "01 / KNOW YOURSELF",
        sectionHeading: "The details <em>make you.</em>",
        sectionIntro: "A little knowledge can change the way you choose your beauty essentials. Start with what makes you, you.",

        skinEyebrow: "THE SKIN EDIT",
        undertoneTitle: "Find your undertone",
        undertoneShort: "The subtle color beneath your skin makes all the difference.",

        undertoneText: `
Your skin undertone is the natural tone beneath your skin's surface.

Unlike your skin color, which can change with sun exposure, your undertone stays the same throughout your life.

Knowing your undertone helps you choose the right makeup shades, hair colors, and clothing colors that enhance your natural beauty.

There are four main undertone types:

✨ Cool Undertone:
Cool undertones have pink, red, or bluish hints beneath the skin.

People with cool undertones usually look best in silver jewelry, cool-toned makeup, rosy shades, and colors like blue, purple, and emerald green.

✨ Warm Undertone:
Warm undertones have golden, peach, or yellow hints beneath the skin.

They are often enhanced by gold jewelry, warm makeup shades, earthy colors, and hair colors like honey, caramel, and golden brown.

✨ Neutral Undertone:
Neutral undertones are a balance between cool and warm tones.

People with neutral undertones can usually wear both silver and gold jewelry and look great in a wide range of colors.

✨ Olive Undertone:
Olive undertones have a unique combination of greenish, golden, or neutral tones.

They often suit earthy colors, deep greens, warm neutrals, and makeup shades.

Discovering your undertone helps you make smarter beauty choices and find products that truly match your natural features.
        `,

        // HAIR POROSITY
        hairEyebrow: "02 / THE HAIR EDIT",
        hairTitle: "Understand your hair",

        hairShort: "Discover what your hair needs, starting with its porosity.",

        hairText: `
Hair porosity describes how easily your hair absorbs and retains moisture.

It depends on the condition of the hair cuticle, which is the outer layer of the hair strand.

There are three main types of hair porosity.

✨ Low Porosity

Low porosity hair has tightly closed cuticles, making it difficult for moisture to enter.

Characteristics:
- Water stays on the surface before soaking in.
- Products tend to build up.
- Hair dries slowly.

Best products:
- Lightweight conditioners.
- Water-based leave-in products.
- Gentle heat while deep conditioning.

✨ Medium Porosity

Medium porosity hair has a balanced cuticle structure.

Characteristics:
- Absorbs moisture easily.
- Retains moisture well.
- Easy to maintain.

Best products:
- Regular conditioners.
- Moisturizing masks.
- Balanced protein treatments.

✨ High Porosity

High porosity hair has open or damaged cuticles.

Characteristics:
- Absorbs moisture quickly.
- Loses moisture very fast.
- Often dry, frizzy, and prone to breakage.

Best products:
- Rich creams.
- Natural oils.
- Protein treatments.

Knowing your hair porosity allows you to choose products that work best for your hair, keeping it healthier, shinier, and easier to manage.
        `,

        // MAKEUP
        makeupTitle: "Makeup products",
        makeupShort: "Find shades that complement your undertone.",
        makeupBtn: "EXPLORE THE EDIT",

        // HAIR COLORS
        hairColorTitle: "Hair color guide",
        hairColorText: "Explore hair colors for your features.",
        hairColorBtn: "DISCOVER COLORS ↗",

        // COLOR PALETTE
        colorTitle: "Your color palette",
        colorShort: "Discover colors that bring your look together.",
        colorBtn: "FIND YOUR PALETTE ↗",

        // DIRECTORY
        directoryEyebrow: "THE LAYCONIC DIRECTORY",
        directoryTitle: "Your beauty, <em>beautifully considered.</em>",
        directoryText: "Explore the edits made to help you find what works for you.",

        makeupEyebrow: "THE MAKEUP EDIT",
        hairColorEyebrow: "THE COLOR EDIT",
        paletteEyebrow: "THE PALETTE EDIT",

        // QUOTE
        quote: "THE BEST BEAUTY ROUTINE IS THE ONE THAT UNDERSTANDS YOU.",
        quoteCaption: "THE LAYCONIC POINT OF VIEW",

        // CLOSING
        closingEyebrow: "A NOTE FROM LAYCONIC",
        closingTitle: "Beauty is not about changing who you are.<br><em>It is about seeing yourself clearly.</em>",
        closingBtn: "BEGIN YOUR BEAUTY EDIT",

        // FOOTER
        footerText: "THE BEAUTY EDIT — MADE PERSONAL.",

        // BUTTONS
        moreBtn: "Read the story",
        lessBtn: "Show less",
        undertoneTest: "TAKE THE UNDERTONE TEST",
        hairPorosityTest: "DISCOVER HAIR POROSITY",

        // PAGE TITLE
        pageTitle: "Layconic — The Beauty Edit",

        // IMAGE ALT TEXTS
        altHero: "Beauty editorial",
        altSkin: "Natural beauty portrait",
        altHair: "Glossy hair editorial",
        altMakeup: "Makeup products",
        altHairColor: "Hair color inspiration",
        altPalette: "Coordinated color palette"
    },

    // ========================================
    // ARABIC
    // ========================================

    ar: {

        // HERO
        cardTitle: "جمالك يبدأ<br><em>بمعرفة نفسك.</em>",
        cardText: "اكتشفي الدرجات والألوان واختيارات الجمال التي تعكس جمالك الطبيعي.",
        heroKicker: "جمال يعكس شخصيتك",
        undertoneBtn: "اكتشفي الأندرتون الخاص بك",
        porosityBtn: "اكتشفي مسامية شعرك",
        heroIndex: "فن اكتشاف جمالك",
        imageCaption: "جمالك، بكل تفاصيله.",
        verticalNote: "مجلة LAYCONIC — منذ 2026",

        // HEADER
        testUndertone: "اكتشفي الأندرتون",
        testPorosity: "مسامية الشعر",
        products: "المكياج",
        palette: "لوحة الألوان",
        hair: "ألوان الشعر",
        ai: "مساعدك في الجمال",

        // INTRO
        introStrip: "ملامحك. ألوانك. بصمتك الخاصة.",

        // UNDERTONE SECTION
        undertoneEyebrow: "01 / اكتشفي نفسك",
        sectionHeading: "التفاصيل الصغيرة <em>تصنع جمالك.</em>",
        sectionIntro: "معرفة بسيطة قد تغيّر طريقة اختيارك لمنتجات الجمال. ابدئي باكتشاف ما يميزك.",

        skinEyebrow: "دليل البشرة",
        undertoneTitle: "اكتشفي الأندرتون الخاص بك",
        undertoneShort: "اللون الخفي تحت سطح بشرتك يصنع فرقًا كبيرًا في اختياراتك.",

        undertoneText: `
الأندرتون هو اللون الطبيعي الموجود تحت سطح البشرة.

يختلف عن لون البشرة الخارجي الذي قد يتغير بسبب التعرض للشمس، بينما يبقى الأندرتون ثابتًا طوال الحياة.

معرفة الأندرتون تساعدك على اختيار درجات المكياج وألوان الشعر والملابس التي تبرز جمالك الطبيعي.

يوجد أربعة أنواع رئيسية للأندرتون:

✨ الأندرتون البارد:

يتميز بوجود درجات وردية أو حمراء أو زرقاء تحت البشرة.

غالبًا تناسب أصحاب الأندرتون البارد الإكسسوارات الفضية وألوان المكياج الباردة والدرجات الوردية، بالإضافة إلى الأزرق والبنفسجي والأخضر الزمردي.

✨ الأندرتون الدافئ:

يحتوي على لمسات ذهبية أو خوخية أو صفراء تحت البشرة.

يبرز جماله مع الإكسسوارات الذهبية وألوان المكياج الدافئة والألوان الترابية، وألوان الشعر مثل العسلي والكراميل والبني الذهبي.

✨ الأندرتون المحايد:

هو مزيج متوازن بين الدرجات الباردة والدافئة.

أصحاب هذا النوع يستطيعون ارتداء الإكسسوارات الذهبية والفضية غالبًا، وتناسبهم مجموعة واسعة من الألوان.

✨ الأندرتون الزيتوني:

يتميز بمزيج فريد من الدرجات الخضراء والذهبية أو المحايدة.

تناسبه عادةً الألوان الترابية والأخضر العميق والدرجات الدافئة المحايدة.

معرفة الأندرتون الخاص بك تساعدك على اختيار منتجات وألوان تناسب ملامحك وتبرز جمالك الطبيعي.
        `,

        // HAIR POROSITY
        hairEyebrow: "02 / عالم الشعر",
        hairTitle: "اكتشفي طبيعة شعرك",

        hairShort: "اكتشفي احتياجات شعرك وابدئي بمعرفة مساميته.",

        hairText: `
مسامية الشعر هي قدرة الشعر على امتصاص الرطوبة والاحتفاظ بها.

تعتمد على حالة الطبقة الخارجية للشعرة، والتي تُعرف باسم الكيوتكل.

يوجد ثلاثة أنواع رئيسية لمسامية الشعر:

✨ المسامية المنخفضة

تكون طبقة الشعرة الخارجية مغلقة بإحكام، لذلك يصعب امتصاص الماء والمنتجات.

الصفات:
- يبقى الماء على سطح الشعر قبل أن يُمتص.
- تتراكم المنتجات بسهولة.
- يجف الشعر ببطء.

أفضل المنتجات:
- البلسم الخفيف.
- المنتجات المائية التي تترك على الشعر.
- استخدام حرارة خفيفة أثناء الترطيب العميق.

✨ المسامية المتوسطة

تتميز بتوازن طبقة الشعرة الخارجية.

الصفات:
- تمتص الترطيب بسهولة.
- تحتفظ بالرطوبة بشكل جيد.
- يسهل الاعتناء بها.

أفضل المنتجات:
- البلسم المعتاد.
- ماسكات الترطيب.
- علاجات البروتين المتوازنة.

✨ المسامية العالية

تكون طبقة الشعرة الخارجية مفتوحة أو متضررة.

الصفات:
- تمتص الماء بسرعة.
- تفقد الرطوبة بسرعة.
- تكون أكثر عرضة للجفاف والهيشان والتقصف.

أفضل المنتجات:
- الكريمات الغنية.
- الزيوت الطبيعية.
- علاجات البروتين.

معرفة مسامية شعرك تساعدك على اختيار المنتجات المناسبة، والحفاظ على صحة الشعر ولمعانه، وبناء روتين عناية يناسب طبيعته.
        `,

        // MAKEUP
        makeupTitle: "منتجات المكياج",
        makeupShort: "اكتشفي درجات المكياج التي تتناسب مع الأندرتون الخاص بك.",
        makeupBtn: "استكشفي المجموعة",

        // HAIR COLORS
        hairColorTitle: "دليل ألوان الشعر",
        hairColorText: "اكتشفي ألوان الشعر التي تتناسب مع ملامحك.",
        hairColorBtn: "اكتشفي الألوان ←",

        // COLOR PALETTE
        colorTitle: "لوحة الألوان الخاصة بك",
        colorShort: "اكتشفي الألوان التي تنسجم مع إطلالتك.",
        colorBtn: "اكتشفي لوحة ألوانك ←",

        // DIRECTORY
        directoryEyebrow: "دليلك للجمال من LAYCONIC",
        directoryTitle: "جمالك، <em>بتفاصيل تستحق الاهتمام.</em>",
        directoryText: "استكشفي الأدلة التي تساعدك على اكتشاف ما يناسبك.",

        makeupEyebrow: "دليل المكياج",
        hairColorEyebrow: "دليل ألوان الشعر",
        paletteEyebrow: "دليل الألوان",

        // QUOTE
        quote: "أفضل روتين للجمال هو الروتين الذي يفهم احتياجاتك.",
        quoteCaption: "فلسفة LAYCONIC",

        // CLOSING
        closingEyebrow: "كلمة من LAYCONIC",
        closingTitle: "الجمال لا يعني أن تغيّري من أنتِ.<br><em>بل أن تكتشفي جمالك كما هو.</em>",
        closingBtn: "ابدئي رحلتك لاكتشاف جمالك",

        // FOOTER
        footerText: "عالم الجمال — بتفاصيل تناسبك.",

        // BUTTONS
        moreBtn: "اقرئي المزيد",
        lessBtn: "عرض أقل",
        undertoneTest: "ابدئي اختبار الأندرتون",
        hairPorosityTest: "اكتشفي مسامية الشعر",

        // PAGE TITLE
        pageTitle: "Layconic — عالم الجمال",

        // IMAGE ALT TEXTS
        altHero: "صورة تحريرية للجمال",
        altSkin: "صورة طبيعية للجمال",
        altHair: "صورة شعر لامع",
        altMakeup: "منتجات المكياج",
        altHairColor: "إلهام لألوان الشعر",
        altPalette: "تنسيق مجموعة من الألوان"
    }

};

// ========================================
// HELPER FUNCTIONS
// ========================================

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function setHTML(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.innerHTML = value;
    }
}

function setSelector(selector, value, useHTML = false) {
    const element = document.querySelector(selector);
    if (element) {
        if (useHTML) {
            element.innerHTML = value;
        } else {
            element.textContent = value;
        }
    }
}

// ========================================
// UPDATE ALL PAGE CONTENT
// ========================================

function updateUI() {
    const t = texts[lang] || texts.ar;

    // HERO
    setHTML("card-title", t.cardTitle);
    setText("card-text", t.cardText);
    setSelector(".hero-kicker", t.heroKicker);
    setSelector(".hero-index span:last-child", t.heroIndex);
    setSelector(".image-caption", t.imageCaption);
    setSelector(".vertical-note", t.verticalNote);
    setHTML("undertone-link", t.undertoneBtn);
    setText("porosity-link", t.porosityBtn);

    // HEADER
    const links = {
        "link-test": t.testUndertone,
        "link-porosity": t.testPorosity,
        "link-products": t.products,
        "link-palette": t.palette,
        "link-hair": t.hair,
        "link-ai": t.ai,
    };

    for (const id in links) {
        setText(id, links[id]);
    }

    // INTRO STRIP
    setSelector(".intro-strip p", t.introStrip);

    // UNDERTONE SECTION
    setSelector(".section-heading .eyebrow", t.undertoneEyebrow);
    setSelector(".section-heading h2", t.sectionHeading, true);
    setSelector(".section-intro", t.sectionIntro);
    setSelector(".feature-content .eyebrow", t.skinEyebrow);
    setText("infoTitle", t.undertoneTitle);
    setText("shortDesc", t.undertoneShort);

    const fullDesc = document.getElementById("fullDesc");
    if (fullDesc) {
        fullDesc.textContent = t.undertoneText.trim();
    }

    // HAIR POROSITY
    const hairEyebrow = document.querySelector(".split-copy .eyebrow");
    if (hairEyebrow) {
        hairEyebrow.textContent = t.hairEyebrow;
    }
    setText("hairTitle", t.hairTitle);
    setText("hairShort", t.hairShort);

    const hairFull = document.getElementById("hairFull");
    if (hairFull) {
        hairFull.textContent = t.hairText.trim();
    }

    // MAKEUP
    setText("makeupTitle", t.makeupTitle);
    setText("makeupShort", t.makeupShort);
    setText("makeupBtn", t.makeupBtn);

    // HAIR COLORS
    setText("hairColorTitle", t.hairColorTitle);
    setText("hairColorText", t.hairColorText);
    setText("hairColorBtn", t.hairColorBtn);

    // COLOR PALETTE
    setText("colorTitle", t.colorTitle);
    setText("colorShort", t.colorShort);
    setText("colorBtn", t.colorBtn);

    // DIRECTORY
    setSelector(".directory-heading .eyebrow", t.directoryEyebrow);
    setSelector(".directory-heading h2", t.directoryTitle, true);
    setSelector(".directory-heading > p:last-child", t.directoryText);

    const directoryLabels = document.querySelectorAll(".directory-overlay small");
    if (directoryLabels.length >= 3) {
        directoryLabels[0].textContent = t.makeupEyebrow;
        directoryLabels[1].textContent = t.hairColorEyebrow;
        directoryLabels[2].textContent = t.paletteEyebrow;
    }

    // QUOTE
    setSelector(".side-quote p", t.quote);
    setSelector(".side-quote small", t.quoteCaption);

    // CLOSING SECTION
    setSelector(".closing-banner .eyebrow", t.closingEyebrow);
    setSelector(".closing-banner h2", t.closingTitle, true);
    setSelector(".closing-link", t.closingBtn);

    // FOOTER
    setSelector(".site-footer--simple p", t.footerText);

    // BUTTONS
    const toggleBtn = document.getElementById("toggleBtn");
    if (toggleBtn && fullDesc) {
        const isOpen = getComputedStyle(fullDesc).display !== "none";
        toggleBtn.textContent = isOpen ? t.lessBtn : t.moreBtn;
    }

    const hairBtn = document.getElementById("hairBtn");
    if (hairBtn && hairFull) {
        const isOpen = getComputedStyle(hairFull).display !== "none";
        hairBtn.textContent = isOpen ? t.lessBtn : t.moreBtn;
    }

    const buttons = document.querySelectorAll(
        ".feature-content .button-outline, .split-copy .button-outline"
    );
    if (buttons.length >= 2) {
        buttons[0].textContent = t.undertoneTest;
        buttons[1].textContent = t.hairPorosityTest;
    }

    // IMAGE ALT TEXTS
    const images = document.querySelectorAll(
        ".hero-visual img, .feature-image img, .split-image img, .directory-card img"
    );
    const altTexts = [
        t.altHero,
        t.altSkin,
        t.altHair,
        t.altMakeup,
        t.altHairColor,
        t.altPalette
    ];
    images.forEach((image, index) => {
        if (altTexts[index]) {
            image.alt = altTexts[index];
        }
    });

    // PAGE LANGUAGE & DIRECTION
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.className = `lang-${lang}`;
    document.title = t.pageTitle;

    // LANGUAGE BUTTON
    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
        langBtn.textContent = lang === "en" ? "ع" : "E";
    }
}

// ========================================
// MENU & LANGUAGE EVENTS
// ========================================

document.addEventListener("click", (event) => {
    const clickedMenuBtn = event.target.closest("#menuBtn");
    const nav = document.getElementById("mainNav") || document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");

    if (clickedMenuBtn && nav && menuBtn) {
        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");
        document.body.classList.toggle("menu-open");
        return;
    }

    const clickedLangBtn = event.target.closest("#langBtn");
    if (clickedLangBtn) {
        lang = lang === "en" ? "ar" : "en";
        localStorage.setItem("siteLang", lang);
        updateUI();
        document.dispatchEvent(new CustomEvent("layconic:langchange", { detail: { lang } }));
    }
});

// ========================================
// MORE INFO TOGGLES
// ========================================

function toggleInfo() {
    const full = document.getElementById("fullDesc");
    const btn = document.getElementById("toggleBtn");
    if (!full || !btn) return;

    const isHidden = getComputedStyle(full).display === "none";
    if (isHidden) {
        full.style.display = "block";
        btn.textContent = texts[lang].lessBtn;
    } else {
        full.style.display = "none";
        btn.textContent = texts[lang].moreBtn;
    }
}

function toggleHair() {
    const full = document.getElementById("hairFull");
    const btn = document.getElementById("hairBtn");
    if (!full || !btn) return;

    const isHidden = getComputedStyle(full).display === "none";
    if (isHidden) {
        full.style.display = "block";
        btn.textContent = texts[lang].lessBtn;
    } else {
        full.style.display = "none";
        btn.textContent = texts[lang].moreBtn;
    }
}

window.toggleInfo = toggleInfo;
window.toggleHair = toggleHair;

// ========================================
// INTRO ANIMATION
// ========================================

window.addEventListener("load", () => {
    const intro = document.getElementById("intro");
    setTimeout(() => {
        if (intro) {
            intro.classList.add("hide", "is-hidden");
            setTimeout(() => {
                intro.style.display = "none";
            }, 800);
        }
    }, 1500);
});

// ========================================
// INITIALIZATION & SCROLL REVEAL
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    updateUI();

    const revealSelectors = [
        ".intro-strip > *",
        ".section-heading > *",
        ".feature-content > *",
        ".split-copy > *",
        ".side-quote > *",
        ".directory-heading > *",
        ".directory-card",
        ".closing-banner > *",
        ".site-footer > *"
    ];

    const imageSelectors = [
        ".feature-image",
        ".split-image"
    ];

    const elements = new Set();

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            elements.add(element);
        });
    });

    const groupedElements = [
        ".intro-strip > *",
        ".section-heading > *",
        ".feature-content > *",
        ".split-copy > *",
        ".side-quote > *",
        ".directory-heading > *",
        ".closing-banner > *",
        ".site-footer > *"
    ];

    groupedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.style.setProperty("--reveal-delay", `${index * 110}ms`);
        });
    });

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    imageSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add("reveal-image");
            elements.add(element);
        });
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -45px 0px"
        });

        elements.forEach(element => {
            observer.observe(element);
        });
    } else {
        elements.forEach(element => {
            element.classList.add("is-visible");
        });
    }

    const nav = document.getElementById("mainNav") || document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");

    if (nav) {
        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                if (menuBtn) {
                    menuBtn.classList.remove("active");
                }
                document.body.classList.remove("menu-open");
            });
        });
    }
});