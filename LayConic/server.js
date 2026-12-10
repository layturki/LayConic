const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".otf": "font/otf"
};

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

function send(res, status, data, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(typeof data === "string" ? data : JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20000) reject(new Error("Request too large"));
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function safeProducts() {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "products.json"), "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function detectUndertone(message = "") {
  const q = String(message).toLowerCase();
  for (const [key, aliases] of Object.entries(UNDERTONE_ALIASES)) {
    if (aliases.some((a) => q.includes(a))) return key;
  }
  return null;
}

function detectPorosity(message = "") {
  const q = String(message).toLowerCase();
  for (const [key, aliases] of Object.entries(POROSITY_ALIASES)) {
    if (aliases.some((a) => q.includes(a))) return key;
  }
  return null;
}

function matchProductsDirect(products, undertone, porosity) {
  return products
    .filter((p) => {
      if (undertone && Array.isArray(p.undertones)) {
        return p.undertones.map((u) => String(u).toLowerCase()).includes(undertone);
      }
      if (porosity && Array.isArray(p.hairPorosity)) {
        return p.hairPorosity.map((h) => String(h).toLowerCase()).includes(porosity);
      }
      return false;
    })
    .map(({ id, name, brand, category, shade, variantName, price, url, image, color, undertones, hairPorosity }) => ({
      id, name, brand, category, shade, variantName, price, url, image, color, undertones, hairPorosity
    }));
}

function answerBeautyQuestion(message, isEn) {
  const q = String(message).toLowerCase();

  // الفرق بين الأندرتون ولون البشرة
  if (/فرق|difference|skin tone|لون البشرة|سطحي/.test(q) && /اندرتون|أندرتون|undertone/.test(q)) {
    return isEn
      ? "Skin tone is the surface color of your skin (fair, medium, tan, deep) and can change with sun exposure. Undertone is the subtle permanent hue underneath your skin (Warm, Cool, Neutral, or Olive). Two people can have the same skin tone but completely different undertones!"
      : "لون البشرة (Skin Tone) هو اللون الظاهري على السطح (فاتح، حنطي، سمراء) وممكن يتغير مع الشمس. أما الأندرتون (Undertone) فهو اللون الأساسي الثابت تحت الجلد (دافئ، بارد، محايد، أو زيتوني). عشان كذا شخصين بنفس درجة السمار ممكن يناسبهم فاونديشن مختلف تماماً!";
  }

  // ليش لازم أعرف الأندرتون
  if (/ليش|لماذا|اهمية|أهمية|فايدة|فائدة|why|benefit/.test(q) && /اندرتون|أندرتون|undertone/.test(q)) {
    return isEn
      ? "Knowing your undertone prevents foundation from looking too orange, pink, or ashy/gray on your skin. It also helps you pick the most flattering lipstick, blush, and jewelry shades effortlessly."
      : "معرفة الأندرتون تخلّيك تختارين درجة الفاونديشن والكونسيلر اللي تندمج مع بشرتك بشكل طبيعي بدون ما تقلب رمادية أو برتقالية، وتساعدك بعد في اختيار ألوان الأرواج والبلاشر وحتى الإكسسوارات اللي تبرز جمالك.";
  }

  // ليش لازم أعرف مسامية الشعر
  if (/ليش|لماذا|اهمية|أهمية|فايدة|فائدة|why|benefit/.test(q) && /مسامي|مسامية|porosity/.test(q)) {
    return isEn
      ? "Hair porosity shows how easily your hair absorbs and holds moisture. Knowing it stops you from wasting money on heavy products that cause buildup (on low porosity) or light products that leave hair dry (on high porosity)."
      : "مسامية الشعر توضح قدرة شعرك على امتصاص الترطيب والاحتفاظ به. معرفتها تحميك من شراء منتجات ثقيلة تسبب تراكمات وقشرة (لو مساميتك منخفضة) أو منتجات خفيفة ما ترطّب شعرك كفاية (لو مساميتك عالية).";
  }

  // شرح الأندرتون وأنواعه
  if (/وش هو|ما هو|اشرح|شرح|what is|explain/.test(q) && /اندرتون|أندرتون|undertone/.test(q)) {
    return isEn
      ? "Skin undertone is the natural hue beneath your skin surface:\n• Warm: golden, peachy, or yellow hints.\n• Cool: pink, red, or bluish hints.\n• Neutral: a balanced mix of warm and cool.\n• Olive: neutral/warm with a subtle greenish/ashy tint."
      : "الأندرتون هو الانعكاس اللوني الأساسي تحت سطح البشرة، وينقسم إلى 4 أنواع:\n• دافئ (Warm): يميل للأصفر أو الذهبي أو الخوخي.\n• بارد (Cool): يميل للوردي أو الأحمر أو المزرق.\n• محايد (Neutral): توازن بين الدافئ والبارد.\n• زيتوني (Olive): مزيج دافئ/محايد مع لمسة خضراء خفيفة.";
  }

  // شرح مسامية الشعر وأنواعها
  if (/وش هي|وش هو|ما هي|ما هو|اشرح|شرح|what is|explain/.test(q) && /مسامي|مسامية|porosity/.test(q)) {
    return isEn
      ? "Hair porosity is your hair's ability to absorb and retain moisture:\n• Low Porosity: tightly closed cuticles; needs lightweight, water-based hydration.\n• Medium Porosity: balanced cuticles; holds moisture well with minimal effort.\n• High Porosity: raised/open cuticles; absorbs water fast and loses it fast, needing rich creams, butters, and oils."
      : "مسامية الشعر هي مدى انفتاح طبقة الشعرة الخارجية (الكيوتيكل) وقدرتها على امتصاص الرطوبة:\n• منخفضة (Low): الحراشف مقفلة، تحتاج مرطبات خفيفة مائية بدون زيوت ثقيلة.\n• متوسطة (Medium): متوازنة وتمتص الترطيب وتحافظ عليه بسهولة.\n• عالية (High): الحراشف مفتوحة، تمتص الماء بسرعة وتفقده بسرعة فتحتاج ترطيب عميق وزبدات وزيوت تقفل الرطوبة.";
  }

  // كيف أعرف نتيجتي
  if (/كيف اعرف|كيف أعرف|اختبار|فحص|how to know|test|quiz/.test(q)) {
    return isEn
      ? "You can take the quick interactive quizzes in our top navigation menu (Undertone Test & Hair Porosity Test), then come back here and tap your result to see matching products!"
      : "تقدرين تعرفين نتيجتك في أقل من دقيقة من خلال الاختبارات الموجودة في القائمة بالأعلى (اختبار الأندرتون واختبار مسامية الشعر)، وبعدها ارجعي هنا واختاري نتيجتك وتطلع لك المنتجات المناسبة فوراً ✨";
  }

  return null;
}

async function chat(req, res) {
  let payload;
  try {
    payload = await readBody(req);
  } catch {
    return send(res, 400, { error: "Invalid request" });
  }

  const message = String(payload.message || "").trim().slice(0, 700);
  if (!message) return send(res, 400, { error: "Message is required" });

  const isEn = payload.language === "en";
  const language = isEn ? "English" : "Arabic";
  const products = safeProducts();
  const profile = payload.profile || {};

  const isQuestion = /\?|؟|ليش|لماذا|وش|ايش|ما هو|ما هي|فرق|كيف|اشرح|why|what|how|difference|explain/.test(message.toLowerCase());
  const toneFromMsg = isQuestion ? null : detectUndertone(message);
  const porosityFromMsg = isQuestion ? null : detectPorosity(message);
  const directMatches = matchProductsDirect(products, toneFromMsg, porosityFromMsg);
  const localFaqAnswer = answerBeautyQuestion(message, isEn);

  if (!process.env.OPENAI_API_KEY) {
    if (localFaqAnswer) {
      return send(res, 200, { reply: localFaqAnswer, products: [] });
    }
    if (toneFromMsg || porosityFromMsg) {
      const label = (toneFromMsg || porosityFromMsg).toUpperCase();
      return send(res, 200, {
        reply: directMatches.length
          ? (isEn ? `Here are the products matching (${label}):` : `إليك المنتجات المطابقة لـ (${label}):`)
          : (isEn ? "No matching products are listed yet." : "لا توجد منتجات مسجلة لهذا الخيار حالياً."),
        products: directMatches
      });
    }
    return send(res, 503, { error: "AI is not configured" });
  }

  const instructions = `You are Layconic, a warm, knowledgeable bilingual beauty educator and product assistant. Reply in ${language}.
1. Answer any question about skin undertones (Warm, Cool, Neutral, Olive), hair porosity (Low, Medium, High), how to identify them, or why they matter clearly, concisely, and helpfully.
2. When the user asks for product recommendations or selects an undertone/porosity, recommend ONLY products present in the supplied catalogue and return their IDs in productIds. If the user is only asking a general educational question (like "what is undertone?" or "why does porosity matter?"), leave productIds empty [] unless they asked for products.
3. Never invent product names, prices, ingredients, shades, URLs, or medical claims.
4. Return valid JSON only with this exact shape: {"reply":"...","productIds":[]}.`;

  const input = {
    profile: { undertone: profile.undertone || null, hairPorosity: profile.porosity || null },
    userMessage: message,
    productCatalogue: products
  };

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions,
        input: JSON.stringify(input),
        max_output_tokens: 1200
      })
    });
    const data = await upstream.json();

    if (!upstream.ok) {
      if (localFaqAnswer) return send(res, 200, { reply: localFaqAnswer, products: [] });
      if (directMatches.length) {
        const label = (toneFromMsg || porosityFromMsg || "").toUpperCase();
        return send(res, 200, {
          reply: isEn ? `Here are the products matching (${label}):` : `إليك المنتجات المطابقة لـ (${label}):`,
          products: directMatches
        });
      }
      return send(res, 502, { error: "AI provider request failed" });
    }

    const output = (data.output || [])
      .flatMap((item) => item.content || [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n");

    let parsed;
    try {
      parsed = JSON.parse(output);
    } catch {
      return send(res, 502, { error: "Could not read assistant response" });
    }

    const allowed = new Set(products.map((p) => String(p.id)));
    const chosen = (Array.isArray(parsed.productIds) ? parsed.productIds : []).filter((id) => allowed.has(String(id)));
    let selected = products
      .filter((p) => chosen.includes(String(p.id)))
      .map(({ id, name, brand, category, shade, variantName, price, url, image, color, undertones, hairPorosity }) => ({
        id, name, brand, category, shade, variantName, price, url, image, color, undertones, hairPorosity
      }));

    if (!selected.length && directMatches.length) {
      selected = directMatches;
    }

    send(res, 200, { reply: String(parsed.reply || localFaqAnswer || ""), products: selected });
  } catch (error) {
    if (localFaqAnswer) return send(res, 200, { reply: localFaqAnswer, products: [] });
    if (directMatches.length) {
      const label = (toneFromMsg || porosityFromMsg || "").toUpperCase();
      return send(res, 200, {
        reply: isEn ? `Here are the products matching (${label}):` : `إليك المنتجات المطابقة لـ (${label}):`,
        products: directMatches
      });
    }
    send(res, 502, { error: "Could not reach AI provider" });
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") return chat(req, res);
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { error: "Method not allowed" });

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(res, 400, { error: "Bad URL" });
  }

  if (pathname === "/") pathname = "/index.html";
  const file = path.resolve(ROOT, "." + pathname);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT, "index.html")) {
    return send(res, 403, { error: "Forbidden" });
  }

  fs.readFile(file, (err, buffer) => {
    if (err) return send(res, 404, "Not found", "text/plain; charset=utf-8");
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(req.method === "HEAD" ? undefined : buffer);
  });
});

server.listen(PORT, () => console.log(`Layconic running at http://localhost:${PORT}`));