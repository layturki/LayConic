# LAYCONIC — AI Beauty Assistant

تمت إضافة صفحة مساعد الجمال إلى الموقع، مع دعم العربية والإنجليزية وربط نتيجة اختباري الأندرتون ومسامية الشعر بالمحادثة.

## تشغيل الموقع محلياً

1. ثبتي Node.js إصدار 18 أو أحدث.
2. افتحي مجلد `LayConic` في Terminal.
3. شغلي:
   ```bash
   npm start
   ```
4. افتحي `http://localhost:3000`، ثم اختاري **AI Beauty** من القائمة.

## تفعيل الذكاء الاصطناعي

الخادم جاهز للاتصال بـ OpenAI API. لا تضعي مفتاح API في ملفات HTML أو JavaScript.

على Windows PowerShell:
```powershell
$env:OPENAI_API_KEY="ضع_مفتاحك_هنا"
$env:OPENAI_MODEL="gpt-4.1-mini"
npm start
```

على macOS / Linux:
```bash
export OPENAI_API_KEY="ضع_مفتاحك_هنا"
export OPENAI_MODEL="gpt-4.1-mini"
npm start
```

إذا لم تتم إضافة المفتاح أو لم يتم تشغيل الخادم، ستعمل الواجهة بوضع إرشادي محلي، لكنها لن تكون محادثة AI حقيقية.

## إضافة المنتجات

أضيفي المنتجات الحقيقية التي تريدين ترشيحها في `data/products.json`. مثال توضيحي — استبدلي البيانات بمنتجاتك الفعلية ولا تتركي بيانات المثال كأنها منتج حقيقي:

```json
[
{
  "id": "foundation-dior-cool-1",
  "name": "Dior Forever Skin Glow",
  "brand": "Dior",
  "category": "foundation",
  "undertones": ["cool"],
  "shade": "1",
  "price": 320,
  "image": "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw76acd4e2/Y0000149/Y0000149_E000001126_E01_selectorPanelMobile.jpg",
  "url": "https://www.dior.com/en_sa/beauty/products/dior-forever-skin-glow-Y0000149.html"
}
]
```

قيم `category` المقترحة: `foundation`, `concealer`, `blush`, `shampoo`, `conditioner`, `mask`, `oil`, `leave-in`.
قيم `undertones`: `warm`, `cool`, `neutral`, `olive`.
قيم `hairPorosity`: `low`, `medium`, `high`.

لا يوصي المساعد إلا بالمنتجات الموجودة في هذا الملف، ولا يخترع أسماء منتجات أو أسعاراً أو روابط.

## ملاحظات مهمة قبل النشر

- لا تنشري ملف `.env` أو مفتاح API في المستودع.
- عند النشر استخدمي استضافة تدعم Node.js ومتغيرات البيئة، وليس استضافة ملفات ثابتة فقط.
- أضيفي المنتجات وروابطها وصورها ومعلوماتها الحقيقية قبل إطلاق ميزة الترشيحات.
- راجعي تكلفة استخدام API وحدود الطلبات، وأضيفي حماية من إساءة الاستخدام قبل فتح الموقع للعامة.
