(() => {
  const $ = (id) => document.getElementById(id);
  const messages = $("chatMessages");
  const input = $("chatInput");
  const form = $("chatForm");
  const langKey = "siteLang";
  let lang = localStorage.getItem(langKey) || "ar";
  let catalogCache = null;

  const profile = () => ({
    undertone: localStorage.getItem("layconicUndertone") || "",
    porosity: localStorage.getItem("layconicPorosity") || ""
  });

  const UNDERTONE_CHOICES = [
    { key: "warm", ar: "دافئ · Warm", en: "Warm" },
    { key: "cool", ar: "بارد · Cool", en: "Cool" },
    { key: "neutral", ar: "محايد · Neutral", en: "Neutral" },
    { key: "olive", ar: "زيتوني · Olive", en: "Olive" }
  ];

  const POROSITY_CHOICES = [
    { key: "low", ar: "منخفضة · Low", en: "Low Porosity" },
    { key: "medium", ar: "متوسطة · Medium", en: "Medium Porosity" },
    { key: "high", ar: "عالية · High", en: "High Porosity" }
  ];

  const copy = {
    ar: {
      eyebrow: "THE PERSONAL BEAUTY EDIT",
      title: 'جمالك، <em>نفهمه.</em>',
      subtitle: "مساعدتك الشخصية لفهم أندرتون بشرتك ومسامية شعرك واختيار المنتجات المناسبة لك.",
      online: "موجودة لمساعدتك",
      clear: "محادثة جديدة ↻",
      welcome: "أهلاً بك في Layconic ✨ اختاري القسم اللي تبينه أولاً:",
      now: "الآن",
      userAvatar: "أنتِ",
      botAvatar: "L",
      prompt1: "منتجات تناسب الأندرتون",
      prompt2: "منتجات لمسامية شعري",
      prompt3: "ما أعرف نتيجتي",
      placeholder: "اكتبي سؤالك عن بشرتك أو شعرك...",
      disclaimer: "التوصيات إرشادية وتعتمد على المعلومات التي تشاركينها. تحققي دائماً من المكونات وملاءمتها لك.",
      footnote: "ملامحك. ألوانك. بصمتك الخاصة.",
      catPorosity: "مسامية الشعر",
      catUndertone: "الأندرتون",
      chooseTone: "اختاري نوع الأندرتون:",
      choosePorosity: "اختاري مسامية الشعر:",
      unknown: "ولا يهمك 💗 تقدرين تسوين الاختبارين من القائمة بالأعلى، وبعدها اختاري من هنا:",
      noProducts: "لا توجد منتجات مسجلة لهذا الخيار حالياً.",
      foundUndertone: (tone, count) => `المنتجات المطابقة لأندرتون (${tone.toUpperCase()}) — عدد النتائج: ${count}`,
      foundPorosity: (por, count) => `منتجات SheaMoisture للمسامية (${por.toUpperCase()}) — عدد النتائج: ${count}`,
      brandLabel: "البراند",
      priceLabel: "السعر",
      currency: "ر.س",
      thinking: "أفكر لك...",
      navTest: "اختبار الأندرتون",
      navPorosity: "مسامية الشعر",
      navMakeup: "المكياج",
      navPalette: "لوحة الألوان",
      navHair: "ألوان الشعر",
      navAi: "المساعد الذكي",
      eyebrow: "THE PERSONAL BEAUTY EDIT",
      // ... باقي مفاتيح copy.ar كما هي
    },
    en: {
      navTest: "Undertone Test",
      navPorosity: "Hair Porosity",
      navMakeup: "Makeup",
      navPalette: "Color Palette",
      navHair: "Hair Colors",
      navAi: "AI Beauty",
      eyebrow: "THE PERSONAL BEAUTY EDIT",
      eyebrow: "THE PERSONAL BEAUTY EDIT",
      title: 'Your beauty, <em>understood.</em>',
      subtitle: "A personal assistant for your skin undertone and hair porosity. Tell us what you know, and discover a more considered beauty routine.",
      online: "Here to help you glow",
      clear: "New chat ↻",
      welcome: "Welcome to Layconic ✨ Choose what you want to start with:",
      now: "Now",
      userAvatar: "You",
      botAvatar: "L",
      prompt1: "Makeup for my undertone",
      prompt2: "Products for my hair porosity",
      prompt3: "I don't know my result",
      placeholder: "Ask me about your skin or hair...",
      disclaimer: "Suggestions are educational and based on the details you share. Always check ingredients and suitability.",
      footnote: "Your features. Your colors. Your signature.",
      catPorosity: "Hair Porosity",
      catUndertone: "Undertone",
      chooseTone: "Choose your undertone:",
      choosePorosity: "Choose your hair porosity:",
      unknown: "No worries 💗 Take the quizzes from the top menu, then choose here:",
      noProducts: "No matching products found for this option yet.",
      foundUndertone: (tone, count) => `Products matching (${tone.toUpperCase()}) undertone — ${count} items:`,
      foundPorosity: (por, count) => `SheaMoisture products for (${por.toUpperCase()}) porosity — ${count} items:`,
      brandLabel: "Brand",
      priceLabel: "Price",
      currency: "SAR",
      thinking: "Thinking..."
    }
  };
  const t = () => copy[lang] || copy.ar;

  const UNDERTONE_ALIASES = {
    warm: ["warm", "دافئ", "دافي", "ورم"],
    cool: ["cool", "بارد", "كول"],
    neutral: ["neutral", "محايد", "نيوترال"],
    olive: ["olive", "زيتوني", "اوليف"]
  };

  const POROSITY_ALIASES = {
    low: ["low", "منخفضة", "منخفض", "قليلة"],
    medium: ["medium", "normal", "متوسطة", "متوسط", "عادية", "عادي"],
    high: ["high", "عالية", "عالي", "مرتفعة"]
  };

  function detectUndertone(rawText = "") {
    const q = String(rawText).toLowerCase().trim();
    for (const [key, aliases] of Object.entries(UNDERTONE_ALIASES)) {
      if (aliases.some((alias) => q.includes(alias))) return key;
    }
    return null;
  }

  function detectPorosity(rawText = "") {
    const q = String(rawText).toLowerCase().trim();
    for (const [key, aliases] of Object.entries(POROSITY_ALIASES)) {
      if (aliases.some((alias) => q.includes(alias))) return key;
    }
    return null;
  }

  function renderMainCategoryButtons(activeCat = "") {
    const porActive = activeCat === "porosity" ? " active" : "";
    const toneActive = activeCat === "undertone" ? " active" : "";
    return `<div class="undertone-options">
      <button type="button" class="undertone-chip${porActive}" data-category="porosity">${escapeHTML(t().catPorosity)}</button>
      <button type="button" class="undertone-chip${toneActive}" data-category="undertone">${escapeHTML(t().catUndertone)}</button>
    </div>`;
  }

  function renderUndertoneButtons(selectedKey = "") {
    return `<div class="undertone-options">${UNDERTONE_CHOICES.map((opt) => {
      const label = escapeHTML(lang === "ar" ? opt.ar : opt.en);
      const isActive = selectedKey === opt.key ? " active" : "";
      return `<button type="button" class="undertone-chip${isActive}" data-undertone="${opt.key}">${label}</button>`;
    }).join("")}</div>`;
  }

  function renderPorosityButtons(selectedKey = "") {
    return `<div class="undertone-options">${POROSITY_CHOICES.map((opt) => {
      const label = escapeHTML(lang === "ar" ? opt.ar : opt.en);
      const isActive = selectedKey === opt.key ? " active" : "";
      return `<button type="button" class="undertone-chip${isActive}" data-porosity="${opt.key}">${label}</button>`;
    }).join("")}</div>`;
  }

  function buildPorosityThumb(item) {
    const por = Array.isArray(item.hairPorosity) ? String(item.hairPorosity[0] || "").toLowerCase() : "";
    const palette = {
      low: { bg: "#e8f3ee", cap: "#2f6f58", accent: "#73a994", label: "LOW" },
      medium: { bg: "#fdf1e6", cap: "#b85d28", accent: "#e29564", label: "MED" },
      high: { bg: "#f7ece4", cap: "#3a261d", accent: "#9e6b4b", label: "HIGH" }
    }[por] || { bg: "#f7ecee", cap: "#702b40", accent: "#bd8796", label: "SM" };

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="14" fill="${palette.bg}"/>
      <rect x="31" y="10" width="18" height="8" rx="3" fill="${palette.cap}"/>
      <rect x="24" y="18" width="32" height="50" rx="8" fill="#ffffff" stroke="${palette.accent}" stroke-width="2"/>
      <rect x="24" y="34" width="32" height="20" fill="${palette.cap}"/>
      <text x="40" y="47" font-family="sans-serif" font-size="9" font-weight="700" fill="#ffffff" text-anchor="middle">${palette.label}</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  async function loadProductsJSON() {
    if (Array.isArray(catalogCache)) return catalogCache;
    const paths = ["../data/products.json", "/data/products.json", "data/products.json"];
    for (const path of paths) {
      try {
        const res = await fetch(path, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json)) {
            catalogCache = json;
            return json;
          }
        }
      } catch (_) {}
    }
    catalogCache = [];
    return [];
  }

  function normalizeBrand(item) {
    if (item.brand && String(item.brand).trim()) return String(item.brand).trim();
    if (item.description && String(item.description).trim()) return String(item.description).trim();
    if (item.name) return String(item.name).split("-")[0].trim();
    return "Layconic";
  }

  function isMakeupProduct(item) {
    if (Array.isArray(item.undertones) && item.undertones.length > 0) return true;
    const cat = String(item.category || "").toLowerCase();
    return ["foundation", "concealer", "blush", "makeup", "lip", "bronzer", "powder"].includes(cat);
  }

  function normalizeMakeupLabel(item) {
    if (item.name && String(item.name).trim()) return String(item.name).trim();
    return item.category || "";
  }

  function normalizePorosityLabel(item) {
    if (item.name && String(item.name).trim()) return String(item.name).trim();
    return item.category || "";
  }

  function filterByUndertone(products, undertone) {
    if (!undertone) return [];
    return products.filter((item) => {
      const tones = Array.isArray(item.undertones)
        ? item.undertones.map((u) => String(u).toLowerCase())
        : [];
      return tones.includes(undertone);
    });
  }

  function filterByPorosity(products, porosity) {
    if (!porosity) return [];
    return products.filter((item) => {
      const porosities = Array.isArray(item.hairPorosity)
        ? item.hairPorosity.map((p) => String(p).toLowerCase())
        : [];
      return porosities.includes(porosity);
    });
  }

  function translateExistingMessages() {
    if (!messages) return;
    messages.querySelectorAll(".message").forEach((wrap) => {
      const isUser = wrap.classList.contains("user-message");
      const avatar = wrap.querySelector(".message-avatar");
      if (avatar) avatar.textContent = isUser ? t().userAvatar : t().botAvatar;

      const timeEl = wrap.querySelector(".message-time");
      if (timeEl) timeEl.textContent = t().now;

      const stateKey = wrap.dataset.stateKey;
      const stateParam = wrap.dataset.stateParam;
      const p = wrap.querySelector(".message-content > p");

      if (stateKey === "welcome" && p) p.textContent = t().welcome;
      if (stateKey === "chooseTone" && p) p.textContent = t().chooseTone;
      if (stateKey === "choosePorosity" && p) p.textContent = t().choosePorosity;
      if (stateKey === "unknown" && p) p.textContent = t().unknown;
      if (stateKey === "noProducts" && p) p.textContent = t().noProducts;
      if (stateKey === "thinking" && p) p.textContent = t().thinking;
      if (stateKey === "foundUndertone" && p) {
        p.textContent = t().foundUndertone(stateParam || "", Number(wrap.dataset.stateCount || 0));
      }
      if (stateKey === "foundPorosity" && p) {
        p.textContent = t().foundPorosity(stateParam || "", Number(wrap.dataset.stateCount || 0));
      }

      if (isUser && wrap.dataset.userType === "category") {
        if (p) p.textContent = stateParam === "porosity" ? t().catPorosity : t().catUndertone;
      } else if (isUser && wrap.dataset.userType === "undertone") {
        const chosen = UNDERTONE_CHOICES.find((c) => c.key === stateParam);
        if (chosen && p) p.textContent = lang === "ar" ? chosen.ar : chosen.en;
      } else if (isUser && wrap.dataset.userType === "porosity") {
        const chosen = POROSITY_CHOICES.find((c) => c.key === stateParam);
        if (chosen && p) p.textContent = lang === "ar" ? chosen.ar : chosen.en;
      } else if (isUser && wrap.dataset.userType === "unknown") {
        if (p) p.textContent = t().prompt3;
      }

      const extraBox = wrap.querySelector(".message-extra");
      if (extraBox) {
        if (extraBox.dataset.extraType === "mainCat") {
          extraBox.innerHTML = renderMainCategoryButtons(stateParam || "");
        } else if (extraBox.dataset.extraType === "undertoneBtns") {
          extraBox.innerHTML = renderUndertoneButtons(stateParam || "");
        } else if (extraBox.dataset.extraType === "porosityBtns") {
          extraBox.innerHTML = renderPorosityButtons(stateParam || "");
        } else if (extraBox.dataset.extraType === "products" && Array.isArray(wrap._productsData)) {
          extraBox.innerHTML = renderProducts(wrap._productsData);
        }
      }
    });
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("lang-ar", lang === "ar");
    document.documentElement.classList.toggle("lang-en", lang === "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t()[el.dataset.i18n];
      if (typeof value === "string") el.innerHTML = value;
    });

    const quickBtns = $("quickPrompts")?.querySelectorAll("button[data-prompt]");
    if (quickBtns && quickBtns.length >= 3) {
      quickBtns[0].textContent = t().prompt1;
      quickBtns[1].textContent = t().prompt2;
      quickBtns[2].textContent = t().prompt3;
    }

    if ($("clearChat")) $("clearChat").textContent = t().clear;
    const onlineEl = document.querySelector(".assistant-identity small");
    if (onlineEl) {
      const dot = onlineEl.querySelector(".online-dot");
      onlineEl.innerHTML = "";
      if (dot) onlineEl.appendChild(dot);
      onlineEl.appendChild(document.createTextNode(" " + t().online));
    }

    input.placeholder = t().placeholder;
    if ($("langBtn")) $("langBtn").textContent = lang === "ar" ? "E" : "ع";

    translateExistingMessages();
  }

  function addMessage(text, who = "assistant", extraMeta = null) {
    const wrap = document.createElement("div");
    wrap.className = `message ${who === "user" ? "user-message" : "assistant-message"}`;

    if (extraMeta?.stateKey) wrap.dataset.stateKey = extraMeta.stateKey;
    if (extraMeta?.stateParam !== undefined) wrap.dataset.stateParam = String(extraMeta.stateParam);
    if (extraMeta?.stateCount !== undefined) wrap.dataset.stateCount = String(extraMeta.stateCount);
    if (extraMeta?.userType) wrap.dataset.userType = String(extraMeta.userType);
    if (Array.isArray(extraMeta?.products)) wrap._productsData = extraMeta.products;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = who === "user" ? t().userAvatar : t().botAvatar;

    const content = document.createElement("div");
    content.className = "message-content";

    const p = document.createElement("p");
    p.textContent = text;
    content.appendChild(p);

    if (extraMeta?.extraHTML) {
      const extra = document.createElement("div");
      extra.className = "message-extra";
      if (extraMeta.extraType) extra.dataset.extraType = extraMeta.extraType;
      extra.innerHTML = extraMeta.extraHTML;
      content.appendChild(extra);
    }

    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = t().now;
    content.appendChild(time);

    wrap.append(avatar, content);
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
    return wrap;
  }

  function renderProducts(products) {
    if (!Array.isArray(products) || !products.length) return "";
    return `<div class="product-results">${products.map((p) => {
      const brand = escapeHTML(normalizeBrand(p));
      const isMakeup = isMakeupProduct(p);
      const detailText = isMakeup ? escapeHTML(normalizeMakeupLabel(p)) : escapeHTML(normalizePorosityLabel(p));
      const priceText = p.price !== undefined && p.price !== null && p.price !== ""
        ? escapeHTML(`${p.price} ${t().currency}`)
        : "";
      const fallbackThumb = buildPorosityThumb(p);
      const img = safeURL(p.image) || fallbackThumb;
      const link = safeURL(p.url);

      return `<div class="product-strip">
        <img class="product-thumb" src="${img}" alt="${brand}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackThumb}'">
        <div class="product-meta">
          <span class="product-brand">${escapeHTML(t().brandLabel)}: ${brand}</span>
          ${detailText ? `<span class="product-shade">${detailText}</span>` : ""}
          ${priceText ? `<span class="product-price">${escapeHTML(t().priceLabel)}: ${priceText}</span>` : ""}
        </div>
        ${link ? `<a class="product-link" href="${link}" target="_blank" rel="noopener noreferrer">↗</a>` : ""}
      </div>`;
    }).join("")}</div>`;
  }

  function handleCategorySelection(cat) {
    if (cat === "porosity") {
      addMessage(t().catPorosity, "user", { userType: "category", stateParam: "porosity" });
      addMessage(t().choosePorosity, "assistant", {
        stateKey: "choosePorosity",
        extraType: "porosityBtns",
        extraHTML: renderPorosityButtons()
      });
      return;
    }
    if (cat === "undertone") {
      addMessage(t().catUndertone, "user", { userType: "category", stateParam: "undertone" });
      addMessage(t().chooseTone, "assistant", {
        stateKey: "chooseTone",
        extraType: "undertoneBtns",
        extraHTML: renderUndertoneButtons()
      });
    }
  }

  async function handleUndertoneSelection(undertoneKey) {
    const chosen = UNDERTONE_CHOICES.find((c) => c.key === undertoneKey);
    const label = chosen ? (lang === "ar" ? chosen.ar : chosen.en) : undertoneKey.toUpperCase();
    addMessage(label, "user", { userType: "undertone", stateParam: undertoneKey });
    const pending = addMessage(t().thinking, "assistant", { stateKey: "thinking" });

    const all = await loadProductsJSON();
    const matched = filterByUndertone(all, undertoneKey);
    pending.remove();

    if (!matched.length) {
      addMessage(t().noProducts, "assistant", {
        stateKey: "noProducts",
        extraType: "undertoneBtns",
        stateParam: undertoneKey,
        extraHTML: renderUndertoneButtons(undertoneKey)
      });
      return;
    }

    addMessage(t().foundUndertone(undertoneKey, matched.length), "assistant", {
      stateKey: "foundUndertone",
      stateParam: undertoneKey,
      stateCount: matched.length,
      extraType: "products",
      products: matched,
      extraHTML: renderProducts(matched)
    });
  }

  async function handlePorositySelection(porosityKey) {
    const chosen = POROSITY_CHOICES.find((c) => c.key === porosityKey);
    const label = chosen ? (lang === "ar" ? chosen.ar : chosen.en) : porosityKey.toUpperCase();
    addMessage(label, "user", { userType: "porosity", stateParam: porosityKey });
    const pending = addMessage(t().thinking, "assistant", { stateKey: "thinking" });

    const all = await loadProductsJSON();
    const matched = filterByPorosity(all, porosityKey);
    pending.remove();

    if (!matched.length) {
      addMessage(t().noProducts, "assistant", {
        stateKey: "noProducts",
        extraType: "porosityBtns",
        stateParam: porosityKey,
        extraHTML: renderPorosityButtons(porosityKey)
      });
      return;
    }

    addMessage(t().foundPorosity(porosityKey, matched.length), "assistant", {
      stateKey: "foundPorosity",
      stateParam: porosityKey,
      stateCount: matched.length,
      extraType: "products",
      products: matched,
      extraHTML: renderProducts(matched)
    });
  }

  async function send(message) {
    const clean = message.trim();
    if (!clean) return;
    addMessage(clean, "user");
    input.value = "";
    const pending = addMessage(t().thinking, "assistant", { stateKey: "thinking" });

    const lower = clean.toLowerCase();
    const detectedTone = detectUndertone(clean);
    const detectedPor = detectPorosity(clean);
    const asksTone = /undertone|اندرتون|أندرتون|بشرة|فاونديشن|كونسيلر|foundation|concealer|makeup|مكياج/.test(lower);
    const asksHair = /شعر|مسامي|مسامية|hair|porosity|شامبو|بلسم|ماسك|زيت|ترطيب|shea/.test(lower);
    const asksUnknown = /ما أعرف|ما اعرف|لا أعرف|unknown|don't know|not sure/.test(lower);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, language: lang, profile: profile() })
      });
      if (!response.ok) throw new Error("API unavailable");
      const data = await response.json();
      let finalProducts = Array.isArray(data.products) ? data.products : [];
      if (!finalProducts.length) {
        const all = await loadProductsJSON();
        if (detectedTone) finalProducts = filterByUndertone(all, detectedTone);
        else if (detectedPor) finalProducts = filterByPorosity(all, detectedPor);
      }
      pending.remove();
      addMessage(data.reply || t().welcome, "assistant", {
        extraType: finalProducts.length ? "products" : "",
        products: finalProducts,
        extraHTML: renderProducts(finalProducts)
      });
    } catch (_) {
      pending.remove();
      if (detectedTone) {
        const all = await loadProductsJSON();
        const matched = filterByUndertone(all, detectedTone);
        addMessage(matched.length ? t().foundUndertone(detectedTone, matched.length) : t().noProducts, "assistant", {
          stateKey: matched.length ? "foundUndertone" : "noProducts",
          stateParam: detectedTone,
          stateCount: matched.length,
          extraType: matched.length ? "products" : "",
          products: matched,
          extraHTML: renderProducts(matched)
        });
        return;
      }
      if (detectedPor) {
        const all = await loadProductsJSON();
        const matched = filterByPorosity(all, detectedPor);
        addMessage(matched.length ? t().foundPorosity(detectedPor, matched.length) : t().noProducts, "assistant", {
          stateKey: matched.length ? "foundPorosity" : "noProducts",
          stateParam: detectedPor,
          stateCount: matched.length,
          extraType: matched.length ? "products" : "",
          products: matched,
          extraHTML: renderProducts(matched)
        });
        return;
      }
      if (asksUnknown) {
        addMessage(t().unknown, "assistant", {
          stateKey: "unknown",
          extraType: "mainCat",
          extraHTML: renderMainCategoryButtons()
        });
        return;
      }
      if (asksHair) {
        addMessage(t().choosePorosity, "assistant", {
          stateKey: "choosePorosity",
          extraType: "porosityBtns",
          extraHTML: renderPorosityButtons()
        });
        return;
      }
      if (asksTone) {
        addMessage(t().chooseTone, "assistant", {
          stateKey: "chooseTone",
          extraType: "undertoneBtns",
          extraHTML: renderUndertoneButtons()
        });
        return;
      }
      addMessage(t().welcome, "assistant", {
        stateKey: "welcome",
        extraType: "mainCat",
        extraHTML: renderMainCategoryButtons()
      });
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function safeURL(value) {
    try {
      const u = new URL(value, location.href);
      return ["http:", "https:"].includes(u.protocol) ? escapeHTML(u.href) : "";
    } catch {
      return "";
    }
  }

  messages.addEventListener("click", (e) => {
    const catBtn = e.target.closest("button[data-category]");
    if (catBtn) {
      handleCategorySelection(catBtn.dataset.category);
      return;
    }
    const toneChip = e.target.closest("button[data-undertone]");
    if (toneChip) {
      handleUndertoneSelection(toneChip.dataset.undertone);
      return;
    }
    const porChip = e.target.closest("button[data-porosity]");
    if (porChip) {
      handlePorositySelection(porChip.dataset.porosity);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    send(input.value);
  });

  $("quickPrompts").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-prompt]");
    if (!btn) return;
    if (btn.dataset.prompt === "undertone") {
      handleCategorySelection("undertone");
      return;
    }
    if (btn.dataset.prompt === "porosity") {
      handleCategorySelection("porosity");
      return;
    }
    addMessage(t().prompt3, "user", { userType: "unknown" });
    addMessage(t().unknown, "assistant", {
      stateKey: "unknown",
      extraType: "mainCat",
      extraHTML: renderMainCategoryButtons()
    });
  });

  $("clearChat").addEventListener("click", () => {
    messages.innerHTML = "";
    addMessage(t().welcome, "assistant", {
      stateKey: "welcome",
      extraType: "mainCat",
      extraHTML: renderMainCategoryButtons()
    });
  });

  $("langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(langKey, lang);
    applyLanguage();
  });

  $("menuBtn").addEventListener("click", () => {
    $("mainNav").classList.toggle("active");
    $("menuBtn").classList.toggle("active");
  });

  applyLanguage();
  const firstMsg = messages.querySelector(".assistant-message");
  if (firstMsg) {
    firstMsg.dataset.stateKey = "welcome";
    const avatar = firstMsg.querySelector(".message-avatar");
    if (avatar) avatar.textContent = t().botAvatar;
    const p = firstMsg.querySelector(".message-content > p");
    if (p) p.textContent = t().welcome;
    const timeEl = firstMsg.querySelector(".message-time");
    if (timeEl) timeEl.textContent = t().now;
    const content = firstMsg.querySelector(".message-content");
    if (content && !content.querySelector(".message-extra")) {
      const box = document.createElement("div");
      box.className = "message-extra";
      box.dataset.extraType = "mainCat";
      box.innerHTML = renderMainCategoryButtons();
      content.insertBefore(box, timeEl);
    }
  }
})();