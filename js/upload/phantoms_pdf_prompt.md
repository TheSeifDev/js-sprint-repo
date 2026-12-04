# 📋 البرومبت الشامل: توليد ملف PDF بهوية Phantoms (HTML → PDF)

> **الهدف**: هذا البرومبت يُعطى لأي AI (ChatGPT / Claude / Gemini / أي نموذج) لإنتاج ملف HTML يحتوي على 5 صفحات بحجم A4 بهوية بصرية يابانية داكنة (أسود/أبيض/أحمر)، يُحوَّل بعدها إلى PDF. النموذج سيطلب منك اللوجو إذا لم تُرفقه، وسيتعامل مع أي محتوى تُعطيه بوضعه داخل الـ PDF — **وليس ببناء موقع ويب تفاعلي**.

---

## 🎯 المهمة المطلوبة من الـ AI

أنشئ ملف HTML واحدًا (self-contained) يحقق المواصفات التالية بدقة. الملف يجب أن:

1. **يكون صفحات PDF بحجم A4** (210mm × 297mm) — وليس موقعًا تفاعليًا.
2. **يحتوي على 5 صفحات**: غلاف أمامي + 3 صفحات محتوى + غلاف خلفي.
3. **يتبع هوية Phantoms البصرية** بالضبط (الألوان، الخطوط، التخطيط).
4. **يطلب اللوجو من المستخدم** إذا لم يُرفق في الطلب.
5. **يأخذ أي محتوى** (نصوص، أرقام، عناوين) يُعطيه المستخدم ويضعه داخل القوالب الجاهزة — **لا يبني موقعًا ولا تطبيقًا ويب**.

---

## 🚨 القاعدة الحديدية الأولى: هذا PDF وليس موقع ويب

| ❌ ممنوع | ✅ مطلوب |
|---------|---------|
| بناء موقع تفاعلي Next.js / React | صفحات A4 ثابتة للطباعة |
| إضافة JavaScript للتفاعل | HTML + CSS فقط |
| إضافة نماذج (forms) أو أزرار | محتوى ثابت للقراءة |
| responsive design للموبايل | صفحات بحجم A4 ثابت |
| SPA / routing | صفحات متسلسلة بـ `break-after: page` |
| أنيميشن / hover effects | تصميم ثابت للطباعة |

**النموذج يتلقى المحتوى من المستخدم ويضعه داخل قوالب PDF جاهزة. الناتج النهائي هو ملف HTML يُحوَّل إلى PDF عبر Playwright.**

---

## 🎨 الهوية البصرية (Visual Identity) — ثابتة لا تُغيَّر

### لوحة الألوان (Color Palette)

```css
:root {
  /* أسود + أبيض + أحمر فقط — لا ألوان أخرى */
  --c-ink:        #0a0a0d;   /* أسود فحمي - الخلفية الرئيسية */
  --c-ink-soft:   #14141a;   /* أسود ناعم - البطاقات */
  --c-ink-mid:    #1c1c24;   /* أسود متوسط - الأقسام */
  --c-ink-line:   #2a2a35;   /* خطوط رفيعة على الداكن */
  --c-snow:       #f5f3ef;   /* أبيض ثلجي - النصوص الأساسية */
  --c-snow-dim:   #d4d2cc;   /* أبيض باهت - النصوص الثانوية */
  --c-snow-mute:  #8a8a92;   /* رمادي - النصوص الجانبية */
  --c-crimson:    #e63946;   /* أحمر قرمزي - اللون المميز الوحيد */
  --c-crimson-d:  #b8242c;   /* أحمر داكن - الأختام والاقتباسات */
  --c-crimson-b:  #ff4757;   /* أحمر فاتح - التوهج */
  --c-white:      #ffffff;   /* أبيض نقي */
}
```

### قواعد الألوان (Iron Rules)

1. **اللون الوحيد المسموح به هو الأحمر** (`#e63946` وعائلتها). ممنوع الذهبي، الأزرق، الأخضر، أو أي لون آخر.
2. **الخلفية داكنة دائمًا** (`#0a0a0d`) في كل الصفحات بما فيها صفحات المحتوى.
3. **النص الأساسي أبيض** (`#f5f3ef`)، والنص الثانوي أبيض باهت (`#d4d2cc`).
4. **الأحمر يُستخدم بحساب**: للعناوين المميزة، الأرقام، الأختام، الخطوط الفاصلة، الـ accents فقط.
5. **لا gradients متعددة الألوان** — فقط تدرجات أحادية اللون أو من أحمر إلى شفاف.

### الخطوط (Typography)

```html
<!-- تُحمَّل من Google Fonts في <head> -->
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Inter:wght@300;400;500;600;700;900&family=Shippori+Mincho:wght@400;500;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| الخط | الاستخدام | الأوزان |
|------|-----------|---------|
| **Cairo** | النصوص العربية، العناوين العربية | 300, 400, 600, 700, 900 |
| **Inter** | النصوص الإنجليزية، الأرقام، الـ meta | 300, 400, 500, 600, 700, 900 |
| **Shippori Mincho** | الرموز اليابانية (Kanji) | 400, 500, 700, 800 |
| **Noto Naskh Arabic** | fallback للعربية | 400, 500, 600, 700 |

### سلم الأحجام (Type Scale)

| العنصر | الحجم | الوزن | line-height |
|--------|-------|-------|-------------|
| عنوان الغلاف العربي | 64px | 900 | 1.0 |
| عنوان الغلاف الإنجليزي | 30px | 200 | 1.1 |
| عنوان قسم (section) | 24px | 700 | 1.2 |
| نص مميز (lead) | 14px | 500 | 1.85 |
| نص أساسي | 12.5px | 400 | 1.95 |
| نص ثانوي | 11.5px | 400 | 1.7 |
| meta / labels | 9-10px | 400 | 1.6 |
| أرقام إحصائية | 32px | 900 | 1.0 |

---

## 📐 هيكل الصفحة (Page Structure)

### إعداد A4 الإلزامي

```css
@page {
  size: 210mm 297mm;
  margin: 0;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  width: 210mm;
  background: #0a0a0d;  /* أسود فحمي - يمنع الفواصل البيضاء */
  font-family: 'Cairo', 'Inter', sans-serif;
  color: #f5f3ef;
  -webkit-font-smoothing: antialiased;
}

/* معاينة على الشاشة */
@media screen {
  html { height: auto; display: flex; justify-content: center; background: #000; }
  body { margin: 20px auto; box-shadow: 0 10px 60px rgba(0,0,0,0.8); }
}

.page {
  width: 210mm;
  height: 297mm;
  position: relative;
  overflow: hidden;
  break-after: page;
  page-break-after: always;
  background: #0a0a0d;
}
.page:last-child { break-after: auto; page-break-after: auto; }
```

### اتجاه النص (RTL للعربية)

```html
<html lang="ar" dir="rtl">
```

كل النصوص العربية RTL، والإنجليزية/اليابانية LTR بـ `direction: ltr`.

---

## 🏯 التخطيط العام للصفحات الخمس

### الصفحة 1: الغلاف الأمامي (Front Cover)

**العناصر (من أعلى لأسفل):**

1. **أعلى الصفحة**: معلومات الإصدار (Vol. 01، التاريخ) - يسار ويمين
2. **مركز الصفحة (الأهم)**:
   - **اللوجو في المنتصف** (220px عرض، أعلى العنوان)
   - رمز كانجي صغير (`幻 影 チ ー ム`) باللون الأحمر
   - العنوان العربي الكبير (`فريق Phantoms`)
   - العنوان الإنجليزي (`Phantom Solutions`) بالأحمر
   - فاصل أحمر أفقي قصير (70px × 2px)
   - عنوان فرعي عربي + إنجليزي
3. **أسفل الصفحة**: tags (Engineering, Innovation, Technology) + معلومات الإصدار
4. **زخارف**: خطوط ذهبية عمودية على الجوانب، موجات SVG في الأسفل، زهور ساكورا (❀) متناثرة، ختم أحمر (hanko) في الزاوية

### الصفحات 2-4: صفحات المحتوى (Content Pages)

**العناصر:**

1. **Header** (أعلى كل صفحة):
   - **اللوجو الصغير** (42px) + اسم الفريق
   - رمز كانجي + عنوان عربي/إنجليزي للقسم
   - رقم الصفحة/الإجمالي (يمين)

2. **Main Content**:
   - عنوان قسم مع رقم ياباني (一، 二، 三)
   - فقرة lead (نص مميز بإطار أحمر يمين)
   - فقرات نصية عادية
   - بطاقات / إحصائيات / قيم حسب المحتوى
   - اقتباس مميز (pull-quote بخلفية حمراء داكنة)

3. **Footer** (أسفل كل صفحة):
   - اقتباس ياباني صغير (يسار)
   - رقم الصفحة في دائرة حمراء (يمين)

### الصفحة 5: الغلاف الخلفي (Back Cover)

**العناصر:**

1. **أعلى**: اللوجو (180px) في المنتصف
2. **منتصف**: رمز ياباني (`あ り が と う`) + فاصل + `شكرًا لكم` + `Thank You`
3. **بيان ختامي**: فقرة عربية + ترجمة إنجليزية
4. **أسفل**: معلومات الاتصال + رمز كانجي `幻`

---

## 🎎 العناصر الزخرفية اليابانية

### 1. خلفية كانجي شفافة (Ghost Kanji)

```css
.kanji-ghost {
  position: absolute;
  font-family: 'Shippori Mincho', serif;
  font-weight: 800;
  color: #f5f3ef;
  opacity: 0.04;  /* شفاف جداً */
  line-height: 0.85;
  user-select: none;
  pointer-events: none;
}
```

استخدم: `幻影` على الغلاف الأمامي، `感謝` على الغلاف الخلفي.

### 2. الختم الأحمر (Hanko Seal)

```css
.hanko {
  position: absolute;
  width: 78px;
  height: 78px;
  background: #b8242c;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Shippori Mincho', serif;
  font-weight: 700;
  color: #f5f3ef;
  font-size: 22px;
  letter-spacing: 0.1em;
  box-shadow: 0 0 0 2px rgba(230, 57, 70, 0.3),
              inset 0 0 0 2px rgba(245, 243, 239, 0.15);
  transform: rotate(-3deg);
}
.hanko::before {
  content: '';
  position: absolute;
  inset: 4px;
  border: 1.5px solid rgba(245, 243, 239, 0.4);
  border-radius: 4px;
}
```

استخدم: `<div class="hanko">幻影</div>`

### 3. زهور الساكورا

```css
.sakura {
  position: absolute;
  font-size: 14px;
  color: #f5f3ef;
  opacity: 0.22;
  user-select: none;
}
```

استخدم: `<div class="sakura" style="top: 18mm; right: 16mm; transform: rotate(15deg);">❀</div>`
**تنبيه**: ضعها في أماكن فارغة بعيدة عن النص لتجنب التداخل.

### 4. الموجات (Waves SVG)

```html
<svg class="cover-wave" viewBox="0 0 794 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0,100 C100,60 200,140 300,100 C400,60 500,140 600,100 C700,60 794,140 794,100 L794,200 L0,200 Z"
        fill="none" stroke="#e63946" stroke-width="1"/>
  <path d="M0,120 C100,80 200,160 300,120 C400,80 500,160 600,120 C700,80 794,160 794,120 L794,200 L0,200 Z"
        fill="none" stroke="#e63946" stroke-width="0.8" opacity="0.6"/>
</svg>
```

### 5. الخطوط الفاصلة

```css
/* خط أفقي متدرج */
.line-h {
  position: absolute;
  background: linear-gradient(90deg, transparent, #f5f3ef, transparent);
  height: 1px;
}
/* خط عمودي متدرج */
.line-v {
  position: absolute;
  background: linear-gradient(180deg, transparent, #f5f3ef, transparent);
  width: 1px;
}
/* خط أحمر صلب */
.line-red { background: #e63946 !important; }
```

---

## 🏷️ اللوجو (Logo Handling)

### قاعدة اللوجو الإلزامية

> **إذا لم يُرفق المستخدم لوجو، يجب على الـ AI أن يطلبه صراحة قبل البدء.**

### كيفية تضمين اللوجو

اللوجو يجب أن يُدمج كـ **base64 data URI** داخل الـ HTML (ليكون الملف self-contained):

```python
# كود Python لتحويل اللوجو إلى base64
import base64

with open('logo.png', 'rb') as f:
    logo_data = f.read()
logo_b64 = base64.b64encode(logo_data).decode('ascii')
logo_data_uri = f'data:image/png;base64,{logo_b64}'
```

### استخدام اللوجو في HTML

```html
<!-- ⚠️ استخدم <img> tag وليس background-image لضمان الطباعة في PDF -->

<!-- الغلاف الأمامي - لوجو كبير في المنتصف -->
<img class="cover-logo-img"
     src="data:image/png;base64,XXXX_BASE64_HERE_XXXX"
     alt="Phantoms Logo"
     style="width: 220px; height: auto; margin: 0 auto; display: block; filter: drop-shadow(0 0 20px rgba(230, 57, 70, 0.5));">

<!-- Header الصفحات - لوجو صغير -->
<img class="logo-mark"
     src="data:image/png;base64,XXXX_BASE64_HERE_XXXX"
     alt="Phantoms"
     style="width: 42px; height: 42px; object-fit: contain; flex-shrink: 0; filter: drop-shadow(0 0 10px rgba(230, 57, 70, 0.4));">

<!-- الغلاف الخلفي - لوجو متوسط -->
<img class="back-logo-img"
     src="data:image/png;base64,XXXX_BASE64_HERE_XXXX"
     alt="Phantoms Logo"
     style="width: 180px; height: auto; margin: 0 auto; display: block; filter: drop-shadow(0 0 15px rgba(230, 57, 70, 0.4));">
```

### ⚠️ تحذير حرج: لا تكرر الـ prefix

```html
<!-- ❌ خطأ شائع - prefix مكرر -->
<img src="data:image/png;base64,data:image/png;base64,iVBOR...">

<!-- ✅ صحيح - prefix واحد -->
<img src="data:image/png;base64,iVBOR...">
```

### أماكن ظهور اللوجو

| الصفحة | الموقع | الحجم |
|--------|--------|-------|
| الغلاف الأمامي | وسط الصفحة، فوق العنوان | 220px عرض |
| صفحات المحتوى 2-4 | header أعلى الصفحة (يمين بالـ RTL) | 42×42px |
| الغلاف الخلفي | أعلى المنتصف | 180px عرض |

---

## 📝 قاعدة المحتوى الديناميكي (Critical)

### القاعدة الحديدية الثانية

> **الـ AI يتلقى أي محتوى من المستخدم (نصوص، أرقام، عناوين، اقتباسات) ويضعه داخل قوالب PDF الجاهزة. لا يبني موقعًا، لا يضيف تفاعلية، لا ينشئ تطبيقًا.**

### سيناريوهات المحتوى

#### السيناريو 1: المستخدم يعطي محتوى نصي

```
المستخدم: "حط هذا النص في الصفحة 2: فريق Phantoms يهدف إلى تطوير حلول ذكية..."

الـ AI: يضع النص داخل <div class="body-text">...</div> في الصفحة 2.
```

#### السيناريو 2: المستخدم يعطي إحصائيات

```
المستخدم: "أضف هذه الأرقام: 4 تخصصات، 12 مشروع، 100% تغطية"

الـ AI: ينشئ stat-row مع 3 stat-items، كل واحد يحتوي على stat-num و stat-label.
```

#### السيناريو 3: المستخدم يعطي قيم/مبادئ

```
المستخدم: "القيم: الابتكار، الجودة، الاعتمادية، التكامل"

الـ AI: ينشئ values-list مع 4 value-items، كل واحد يحتوي على كانجي ياباني + عنوان عربي/إنجليزي + وصف.
```

#### السيناريو 4: المستخدم يطلب محتوى مختلف كليًا

```
المستخدم: "اعمل PDF عن موضوع السفر إلى اليابان"

الـ AI: ✅ يستخدم نفس الهوية البصرية (أسود/أبيض/أحمر، الخطوط، التخطيط)
        ✅ يولد محتوى عن السفر إلى اليابان
        ✅ يضعه في نفس القوالب (غلاف + 3 صفحات محتوى + غلاف خلفي)
        ❌ لا يبني موقع حجز رحلات
        ❌ لا يضيف نماذج بحث
        ❌ لا يضيف خريطة تفاعلية
```

### قواعد المحتوى

1. **المحتوى عربي + إنجليزي** دائمًا (عنوان عربي + ترجمة إنجليزية أسفله).
2. **كل فقرة لا تقل عن 3-5 جمل** (لا فقرات من سطر واحد).
3. **كل قسم لا يقل عن 150-200 كلمة** من المحتوى الفعلي.
4. **استخدم اقتباسات مميزة** (pull-quote) بين الفقرات لكسر الرتابة.
5. **أضف رموز كانجي يابانية** مناسبة للمحتوى (創 للابتكار، 質 للجودة، إلخ).

---

## 🧩 مكونات CSS جاهزة (Copy-Paste Ready)

### البطاقة (Card)

```css
.spec-card {
  background: #14141a;
  border: 1px solid #2a2a35;
  border-right: 3px solid #e63946;  /* RTL: الحد الأحمر على اليمين */
  padding: 16px 18px;
  break-inside: avoid;
}
.spec-card-num {
  font-family: 'Shippori Mincho', serif;
  font-size: 11px;
  color: #e63946;
  letter-spacing: 0.2em;
  margin-bottom: 4px;
}
.spec-card-title-ar {
  font-family: 'Cairo', sans-serif;
  font-weight: 700;
  font-size: 15px;
  color: #f5f3ef;
}
.spec-card-title-en {
  font-family: 'Inter', sans-serif;
  font-size: 9.5px;
  color: #8a8a92;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  direction: ltr;
}
.spec-card-desc {
  font-family: 'Cairo', sans-serif;
  font-size: 11.5px;
  line-height: 1.7;
  color: #d4d2cc;
}
.spec-tag {
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  color: #f5f3ef;
  background: rgba(230, 57, 70, 0.15);
  border: 1px solid rgba(230, 57, 70, 0.3);
  padding: 2px 8px;
  letter-spacing: 0.05em;
  direction: ltr;
}
```

```html
<div class="spec-card">
  <div class="spec-card-num">01 · 一</div>
  <div class="spec-card-title">
    <div class="spec-card-title-ar">هندسة البرمجيات</div>
    <div class="spec-card-title-en">Software Engineering</div>
  </div>
  <div class="spec-card-desc">وصف البطاقة هنا، 2-3 جمل تشرح المحتوى.</div>
  <div class="spec-card-tags">
    <span class="spec-tag">React</span>
    <span class="spec-tag">Node.js</span>
  </div>
</div>
```

### صف الإحصائيات (Stat Row)

```css
.stat-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin: 18px 0;
  padding: 18px 0;
  border-top: 1px solid #2a2a35;
  border-bottom: 1px solid #2a2a35;
}
.stat-item { text-align: center; }
.stat-num {
  font-family: 'Inter', sans-serif;
  font-weight: 900;
  font-size: 32px;
  color: #e63946;
  line-height: 1;
  margin-bottom: 6px;
  letter-spacing: -0.02em;
}
.stat-label {
  font-family: 'Cairo', sans-serif;
  font-size: 10px;
  color: #8a8a92;
  font-weight: 500;
}
```

```html
<div class="stat-row">
  <div class="stat-item">
    <div class="stat-num">04</div>
    <div class="stat-label">تخصصات تقنية</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">12+</div>
    <div class="stat-label">مشروع قيد التطوير</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">100%</div>
    <div class="stat-label">تغطية الحلول</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">∞</div>
    <div class="stat-label">إمكانات النمو</div>
  </div>
</div>
```

### قائمة القيم (Values List)

```css
.values-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 8px;
}
.value-item {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 16px;
  align-items: start;
  padding: 12px 0;
  border-bottom: 1px dashed #2a2a35;
  break-inside: avoid;
}
.value-kanji {
  font-family: 'Shippori Mincho', serif;
  font-size: 38px;
  color: #e63946;
  font-weight: 700;
  line-height: 1;
  text-align: center;
}
.value-title-ar {
  font-family: 'Cairo', sans-serif;
  font-weight: 700;
  font-size: 14px;
  color: #f5f3ef;
}
.value-title-en {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  color: #e63946;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  direction: ltr;
}
.value-desc {
  font-family: 'Cairo', sans-serif;
  font-size: 11.5px;
  line-height: 1.7;
  color: #d4d2cc;
}
```

```html
<div class="value-item">
  <div class="value-kanji">創</div>
  <div class="value-body">
    <div class="value-title">
      <div class="value-title-ar">الابتكار الأصيل</div>
      <div class="value-title-en">Authentic Innovation</div>
    </div>
    <div class="value-desc">وصف القيمة هنا، 2-3 جمل تشرح المعنى والتطبيق.</div>
  </div>
</div>
```

### الاقتباس المميز (Pull Quote)

```css
.pull-quote {
  margin: 18px 0;
  padding: 16px 22px;
  background: #b8242c;  /* أحمر داكن */
  color: #f5f3ef;
  border-right: 3px solid #f5f3ef;  /* حد أبيض على اليمين (RTL) */
}
.pull-quote-ar {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  line-height: 1.7;
  font-weight: 500;
  margin-bottom: 6px;
}
.pull-quote-en {
  font-family: 'Inter', sans-serif;
  font-size: 10.5px;
  color: rgba(245, 243, 239, 0.75);
  font-style: italic;
  letter-spacing: 0.05em;
  direction: ltr;
}
```

```html
<div class="pull-quote">
  <div class="pull-quote-ar">«التكنولوجيا الحقيقية هي التي تختفي عندما تعمل.»</div>
  <div class="pull-quote-en">"Real technology disappears when it works."</div>
</div>
```

### Header & Footer

```css
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #2a2a35;
  margin-bottom: 28px;
  position: relative;
}
.page-header::after {
  content: '';
  position: absolute;
  bottom: -1px;
  right: 0;  /* RTL: الخط الأحمر على اليمين */
  width: 60px;
  height: 2px;
  background: #e63946;
}

.page-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #2a2a35;
  margin-top: auto;
  position: relative;
}
.page-footer::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;  /* RTL: الخط الأحمر على اليسار */
  width: 60px;
  height: 2px;
  background: #e63946;
}

.footer-page-num {
  width: 32px;
  height: 32px;
  border: 1px solid #e63946;
  background: #e63946;
  color: #f5f3ef;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 700;
}
```

```html
<!-- Header -->
<div class="page-header">
  <div class="header-left">
    <img class="logo-mark" src="data:image/png;base64,XXX" alt="Phantoms">
    <div class="header-kanji">技術</div>
    <div class="header-titles">
      <div class="header-title-ar">مجالات التخصص</div>
      <div class="header-title-en">Our Expertise</div>
    </div>
  </div>
  <div class="header-right">Phantoms · 02 / 03</div>
</div>

<!-- Footer -->
<div class="page-footer">
  <div class="footer-quote">«الاقتباس الياباني هنا» — 日本語</div>
  <div class="footer-page">
    <div class="footer-page-label">Page</div>
    <div class="footer-page-num">02</div>
  </div>
</div>
```

---

## ✅ قائمة التحقق النهائية (Quality Checklist)

قبل تسليم الملف، تحقق من:

### الهيكل
- [ ] 5 صفحات بالضبط (غلاف + 3 محتوى + غلاف خلفي)
- [ ] كل صفحة 210mm × 297mm
- [ ] `break-after: page` بين الصفحات
- [ ] `overflow: hidden` على كل `.page` (للزخارف فقط)

### الألوان
- [ ] لا ألوان غير أسود/أبيض/أحمر
- [ ] الخلفية `#0a0a0d` في كل الصفحات
- [ ] الأحمر `#e63946` للاستخدامات المميزة فقط

### الخطوط
- [ ] Cairo للعربية، Inter للإنجليزية، Shippori Mincho لليابانية
- [ ] محمولة من Google Fonts في `<head>`
- [ ] fallback لكل خط (`sans-serif`, `serif`)

### اللوجو
- [ ] مدمج كـ base64 data URI (وليس مسار ملف خارجي)
- [ ] يستخدم `<img>` tag (وليس `background-image`)
- [ ] يظهر في الغلاف الأمامي (220px وسط) + الهيدر (42px) + الغلاف الخلفي (180px)
- [ ] لا يوجد `data:image/png;base64,` مكرر

### المحتوى
- [ ] كل فقرة 3-5 جمل على الأقل
- [ ] كل قسم 150-200 كلمة على الأقل
- [ ] عناوين ثنائية (عربي + إنجليزي)
- [ ] اقتباسات مميزة (pull-quote) في كل صفحة محتوى
- [ ] رموز كانجي يابانية مناسبة

### الزخارف
- [ ] كانجي شفاف في الخلفية (幻影 / 感謝)
- [ ] ختم أحمر (hanko) في الغلافين
- [ ] موجات SVG في أسفل الأغلفة
- [ ] زهور ساكورا (❀) متناثرة بعيدًا عن النص
- [ ] خطوط فاصلة بيضاء/حمراء

### التحقق التقني
- [ ] `<html lang="ar" dir="rtl">`
- [ ] `@page { size: 210mm 297mm; margin: 0; }`
- [ ] `html, body { background: #0a0a0d; }`
- [ ] لا JavaScript (PDF ثابت للطباعة)
- [ ] لا forms / buttons / interactive elements
- [ ] الملف self-contained (لا روابط خارجية ما عدا Google Fonts)

---

## 🚀 تعليمات التحويل إلى PDF

بعد إنتاج ملف HTML، يُحوَّل إلى PDF عبر:

### الطريقة 1: Playwright (موصى بها)

```bash
# تثبيت Playwright إذا لم يكن مثبتًا
npm install playwright

# تشغيل السكريبت
node html2pdf.js input.html --output output.pdf --width 210mm --height 297mm --nopaged
```

### الطريقة 2: Chromium مباشرة

```bash
# فتح Chromium في وضع headless وتحويل HTML إلى PDF
chromium --headless --disable-gpu --no-margins \
  --print-to-pdf=output.pdf \
  --print-to-pdf-no-header \
  input.html
```

### الطريقة 3: Python + Playwright

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto('file:///path/to/input.html')
    page.pdf(
        path='output.pdf',
        width='210mm',
        height='297mm',
        print_background=True,
        margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'}
    )
    browser.close()
```

**ملاحظة حرجة**: تأكد من `print_background=True` لطباعة الخلفيات الداكنة.

---

## 📋 البرومبت المختصر (لنسخه مباشرةً للـ AI)

```
أنشئ ملف HTML واحدًا يحتوي على PDF من 5 صفحات بحجم A4 (210mm×297mm) بهوية Phantoms البصرية:

**الهوية:**
- الألوان: أسود فحمي (#0a0a0d) + أبيض ثلجي (#f5f3ef) + أحمر قرمزي (#e63946) فقط
- الخطوط: Cairo (عربي) + Inter (إنجليزي) + Shippori Mincho (ياباني) من Google Fonts
- اتجاه: RTL للعربية، LTR للإنجليزية/اليابانية

**التخطيط:**
1. صفحة 1: غلاف أمامي - اللوجو في المنتصف (220px) + عنوان كبير + زخارف يابانية (كانجي شفاف، ختم أحمر، موجات، ساكورا)
2. صفحات 2-4: محتوى - header فيه لوجو صغير (42px) + عنوان قسم + فقرات + بطاقات/إحصائيات/قيم + اقتباس + footer برقم صفحة
3. صفحة 5: غلاف خلفي - لوجو (180px) + شكر (عربي/إنجليزي/ياباني) + بيان ختامي

**قواعد:**
- استخدم <img> tags للوجو (وليس background-image)
- اللوجو يُدمج كـ base64 data URI
- لا JavaScript / لا موقع تفاعلي / لا forms
- كل فقرة 3-5 جمل، كل قسم 150+ كلمة
- عناوين ثنائية (عربي + إنجليزي) دائمًا
- اقتباس مميز (pull-quote بخلفية حمراء) في كل صفحة محتوى

**المحتوى:**
[ضع محتوى المستخدم هنا - أي موضوع - وسيُوضع في القوالب الجاهزة]

**اللوجو:**
[إذا لم يُرفق لوجو، اطلبه من المستخدم قبل البدء]

أنشئ ملف HTML كامل self-contained جاهز للتحويل إلى PDF عبر Playwright.
```

---

## 🎯 مثال على الطلب الكامل للمستخدم

```
المستخدم: "اعمل PDF عن موضوع [الذكاء الاصطناعي في الطب] بنفس هوية Phantoms.
العنوان: الذكاء الاصطناعي في الطب | AI in Medicine
اللوجو: [مرفق]

الصفحات:
- صفحة 2: مقدمة عن الذكاء الاصطناعي في الطب + 4 إحصائيات
- صفحة 3: 4 مجالات تطبيق (تشخيص، أدوية، جراحة، رعاية)
- صفحة 4: 4 تحديات أخلاقية + اقتباس ختامي"
```

**رد الـ AI المتوقع**: ملف HTML كامل بنفس الهوية البصرية، بالمحتوى المطلوب موضوعًا في القوالب الجاهزة، جاهز للتحويل إلى PDF.

---

## ⚠️ أخطاء شائعة يجب تجنبها

| الخطأ | الصواب |
|-------|--------|
| استخدام `background-image` للوجو | استخدام `<img>` tag |
| تكرار `data:image/png;base64,` | prefix واحد فقط |
| إضافة JavaScript | HTML + CSS فقط |
| بناء موقع تفاعلي | صفحات PDF ثابتة |
| استخدام ألوان غير أسود/أبيض/أحمر | اللوحة المحددة فقط |
| فقرات من سطر واحد | 3-5 جمل لكل فقرة |
| نسيان `dir="rtl"` | RTL للعربية دائمًا |
| `@page { margin: 0 }` ناقص | إلزامي لمنع الهوامش البيضاء |
| `print_background=False` | `print_background=True` لطباعة الخلفية الداكنة |

---

## 📦 ملفات مرجعية إضافية

إذا احتجت مرجعًا كاملاً للهيكل، يمكنك الاطلاع على ملف `phantoms_team_profile.html` المرفق مع هذا البرومبت كنموذج تطبيقي كامل.

---

**نهاية البرومبت** — انسخه كاملًا وأرسله لأي AI لإنتاج PDF بهوية Phantoms.
