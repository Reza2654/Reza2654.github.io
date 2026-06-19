# 🤝 راهنمای مشارکت

از علاقه شما به مشارکت در این پروژه سپاسگزاریم! این راهنما به شما کمک می‌کند تا به بهترین شکل در توسعه پروژه مشارکت کنید.

## 📋 فهرست مطالب

- [شروع سریع](#شروع-سریع)
- [استانداردهای کد](#استانداردهای-کد)
- [فرآیند مشارکت](#فرآیند-مشارکت)
- [راهنمای طراحی](#راهنمای-طراحی)
- [تست و کیفیت](#تست-و-کیفیت)

## 🚀 شروع سریع

### نصب محیط توسعه

1. Fork کردن repository
2. Clone کردن fork شده:
```bash
git clone https://github.com/YOUR-USERNAME/samane-modares.git
cd samane-modares
```

3. اجرای پروژه:
```bash
# روش 1: استفاده از Live Server
npx live-server

# روش 2: استفاده از Python
python -m http.server 8000

# روش 3: باز کردن مستقیم index-v2.html
```

## 📝 استانداردهای کد

### HTML

- از semantic HTML استفاده کنید
- ARIA labels را فراموش نکنید
- Alt text برای تصاویر الزامی است
- Direction RTL را حفظ کنید

```html
<!-- ✅ خوب -->
<button aria-label="بستن مودال" class="btn btn-ghost">
  <span aria-hidden="true">✕</span>
</button>

<!-- ❌ بد -->
<div onclick="close()">X</div>
```

### CSS

- از CSS Variables استفاده کنید
- Mobile-first approach
- BEM naming convention (اختیاری)
- حداکثر nesting: 3 سطح

```css
/* ✅ خوب */
.button {
  background: var(--color-primary-500);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
}

/* ❌ بد */
.button {
  background: #6366f1;
  padding: 12px 24px;
  border-radius: 12px;
}
```

### JavaScript

- استفاده از ES6+ features
- Async/await به جای callbacks
- نام‌گذاری واضح و توصیفی
- جلوگیری از global variables

```javascript
// ✅ خوب
async function fetchUserMessages(userId) {
  try {
    const response = await api.get(`/messages/${userId}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

// ❌ بد
function getMsg(id) {
  api.get('/messages/' + id).then(r => r.data);
}
```

## 🔄 فرآیند مشارکت

### 1. ایجاد Issue

قبل از شروع کار روی یک feature، یک issue ایجاد کنید:

- **Bug Report**: توضیح مشکل، مراحل بازتولید، نتیجه مورد انتظار
- **Feature Request**: توضیح ویژگی، Use case، پیشنهاد پیاده‌سازی

### 2. ایجاد Branch

```bash
# Feature
git checkout -b feature/add-notification-system

# Bug fix
git checkout -b fix/login-validation

# UI improvement
git checkout -b ui/improve-dashboard-cards
```

### 3. Commit Messages

از Conventional Commits استفاده کنید:

```bash
# Feature
git commit -m "feat: add real-time notification system"

# Bug fix
git commit -m "fix: resolve RTL layout issue in sidebar"

# UI/Style
git commit -m "style: improve card shadow and spacing"

# Documentation
git commit -m "docs: update installation guide"

# Refactor
git commit -m "refactor: extract modal logic to separate module"
```

### 4. Pull Request

- عنوان واضح و توصیفی
- توضیح تغییرات انجام شده
- اسکرین‌شات برای تغییرات UI
- لینک به issue مربوطه
- Checklist تکمیل شده

Template:
```markdown
## تغییرات
- افزودن سیستم نوتیفیکیشن real-time
- بهبود UI کارت‌های داشبورد

## Screenshots
![Before](before.png)
![After](after.png)

## Checklist
- [x] کد تست شده است
- [x] Design system رعایت شده
- [x] Responsive است
- [x] Accessible است
- [ ] Documentation به‌روز شده
```

## 🎨 راهنمای طراحی

### استفاده از Design Tokens

همیشه از CSS Variables استفاده کنید:

```css
/* ✅ درست */
.card {
  background: var(--surface-default);
  color: var(--text-primary);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}

/* ❌ غلط */
.card {
  background: rgba(255, 255, 255, 0.8);
  color: #111827;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
```

### Spacing System

از مضربی از 4px استفاده کنید:

```css
/* ✅ درست */
margin: var(--space-4);        /* 16px */
padding: var(--space-6);       /* 24px */
gap: var(--space-3);           /* 12px */

/* ❌ غلط */
margin: 15px;
padding: 22px;
gap: 10px;
```

### Color Usage

```css
/* پس‌زمینه‌ها */
background: var(--bg-primary);      /* سفید / تیره */
background: var(--bg-secondary);    /* خاکستری خیلی روشن */
background: var(--surface-default); /* کارت‌ها و surfaces */

/* متن‌ها */
color: var(--text-primary);         /* متن اصلی */
color: var(--text-secondary);       /* متن ثانویه */
color: var(--text-tertiary);        /* متن کم‌اهمیت */

/* رنگ‌های معنایی */
background: var(--color-success-500);  /* موفقیت */
background: var(--color-error-500);    /* خطا */
background: var(--color-warning-500);  /* هشدار */
background: var(--color-info-500);     /* اطلاعات */
```

### Typography Scale

```css
/* عناوین */
font-size: var(--font-size-4xl);   /* 36px - عنوان اصلی صفحه */
font-size: var(--font-size-3xl);   /* 30px - عنوان بخش */
font-size: var(--font-size-2xl);   /* 24px - عنوان کارت */
font-size: var(--font-size-xl);    /* 20px - زیرعنوان */

/* متن */
font-size: var(--font-size-base);  /* 16px - متن عادی */
font-size: var(--font-size-sm);    /* 14px - متن کوچک */
font-size: var(--font-size-xs);    /* 12px - caption */
```

### Animation Guidelines

```css
/* سرعت انیمیشن */
transition: all var(--transition-fast);   /* 150ms - hover effects */
transition: all var(--transition-base);   /* 250ms - default */
transition: all var(--transition-slow);   /* 350ms - complex animations */

/* ✅ خوب */
.button {
  transition: transform var(--transition-fast),
              box-shadow var(--transition-fast);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* ❌ بد - انیمیشن بدون هدف */
.button {
  animation: spin 2s infinite;
}
```

## ✅ تست و کیفیت

### Checklist قبل از Submit

#### Functionality
- [ ] Feature کامل کار می‌کند
- [ ] Bug fix مشکل را حل کرده
- [ ] Edge cases تست شده
- [ ] Error handling مناسب

#### Design
- [ ] Design system رعایت شده
- [ ] Spacing صحیح است
- [ ] Colors از variables استفاده می‌کند
- [ ] Typography مناسب است
- [ ] Dark mode به درستی کار می‌کند

#### Responsive
- [ ] موبایل (320px - 768px)
- [ ] تبلت (768px - 1024px)
- [ ] دسکتاپ (1024px+)
- [ ] Landscape orientation

#### Accessibility
- [ ] Keyboard navigation
- [ ] Focus states واضح
- [ ] ARIA labels
- [ ] Color contrast (WCAG AA)
- [ ] Touch targets >= 44px
- [ ] Screen reader friendly

#### Performance
- [ ] No console errors
- [ ] No memory leaks
- [ ] Animations smooth (60fps)
- [ ] Images optimized

#### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## 🐛 گزارش باگ

Template:

```markdown
**توضیح باگ**
توضیح واضح و مختصر از مشکل

**مراحل بازتولید**
1. برو به '...'
2. کلیک کن روی '...'
3. اسکرول کن به '...'
4. مشاهده خطا

**رفتار مورد انتظار**
توضیح آنچه انتظار داشتید اتفاق بیفتد

**Screenshots**
در صورت امکان، اسکرین‌شات اضافه کنید

**محیط:**
 - OS: [e.g. Windows 11]
 - Browser: [e.g. Chrome 120]
 - Version: [e.g. 2.0.0]
```

## 💡 پیشنهاد Feature

Template:

```markdown
**مشکل یا نیاز**
توضیح مشکلی که این feature حل می‌کند

**راه‌حل پیشنهادی**
توضیح واضح از feature پیشنهادی

**جایگزین‌ها**
راه‌حل‌های جایگزین که در نظر گرفته‌اید

**Context اضافی**
هر اطلاعات دیگری که مفید باشد
```

## 🎓 منابع

- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)
- [JavaScript Best Practices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## 📞 ارتباط

سوالی دارید؟
- Issue باز کنید
- در Discussions شرکت کنید

---

با تشکر از مشارکت شما! 🙏
