<div align="center">
  <img src="/public/sarbon_favicon_1770589490450.png" alt="Sarbon Logo" width="120" />
  <h1>Sarbon - Biznesni Rivojlantirish Agentligi</h1>
  <p><strong>Nazariya emas — amaliy yechimlar</strong></p>
</div>

---

## 📋 Loyiha Haqida

Sarbon - xususiy maktablar, o'quv markazlari va o'rta bizneslar uchun raqamli transformatsiya va marketing yechimlarini taqdim etuvchi agentlikning rasmiy veb-sayti.

### ✨ Asosiy Xususiyatlar

- 🌓 **Dark/Light Mode** - Foydalanuvchi tanloviga qarab qorong'u va yorug' rejim
- 🌍 **3 Til** - O'zbek, Rus va Ingliz tillarida
- 📱 **Responsive Design** - Barcha qurilmalarda mukammal ko'rinish
- ♿ **Accessibility** - ARIA atributlari va klaviatura navigatsiyasi
- 🎨 **Modern UI/UX** - Zamonaviy animatsiyalar va o'tishlar
- 📧 **Contact Form** - Telegram bot integratsiyasi bilan

---

## 🛠️ Texnologiyalar

- **Frontend Framework:** React 19.2.4
- **Build Tool:** Vite 6.2.0
- **Styling:** Tailwind CSS (CDN)
- **Language:** TypeScript 5.8.2
- **Internationalization:** i18next 25.8.4, react-i18next 16.5.4
- **Fonts:** Manrope (Google Fonts)

---

## 🚀 O'rnatish va Ishga Tushirish

### Talablar

- Node.js 18+ yoki yuqori versiya
- npm yoki yarn

### 1. Repository ni Klonlash

```bash
git clone https://github.com/[username]/sarbon-web.git
cd sarbon-web
```

### 2. Dependencies ni O'rnatish

```bash
npm install
```

### 3. Environment Variables ni Sozlash

`.env.example` faylidan `.env.local` yarating:

```bash
cp .env.example .env.local
```

`.env.local` faylini tahrirlang va o'z qiymatlaringizni kiriting:

```env
# Telegram Bot Configuration
VITE_BOT_TOKEN=your_telegram_bot_token
VITE_CHAT_IDS=your_chat_id_1,your_chat_id_2
```

**Telegram Bot Token olish:**
1. [@BotFather](https://t.me/BotFather) ga murojaat qiling
2. `/newbot` buyrug'ini yuboring
3. Bot nomini va username ni kiriting
4. Olingan tokenni `.env.local` ga qo'shing

**Chat ID olish:**
1. [@userinfobot](https://t.me/userinfobot) ga `/start` yuboring
2. Sizning Chat ID ni ko'rsatadi

### 4. Development Server ni Ishga Tushirish

```bash
npm run dev
```

Brauzerda `http://localhost:3000` ochiladi.

---

## 📦 Production Build

### Build Yaratish

```bash
npm run build
```

Build fayllari `dist/` papkasida saqlanadi.

### Build ni Preview Qilish

```bash
npm run preview
```

---

## 🌐 Vercel ga Deploy Qilish

### Variant 1: Vercel Dashboard

1. [Vercel](https://vercel.com) ga kiring
2. "New Project" tugmasini bosing
3. GitHub repository ni import qiling
4. Environment Variables ni qo'shing:
   - `VITE_BOT_TOKEN`
   - `VITE_CHAT_IDS`
5. "Deploy" tugmasini bosing

### Variant 2: Vercel CLI

```bash
# Vercel CLI ni o'rnatish
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production ga deploy
vercel --prod
```

---

## 📁 Loyiha Strukturasi

```
sarbon-web/
├── components/          # React komponentlar
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Contact.tsx
│   └── ...
├── contexts/           # React Context (Theme, Language)
│   ├── ThemeContext.tsx
│   └── LanguageContext.tsx
├── lib/                # Utility funksiyalar
│   └── translations.ts
├── public/             # Static fayllar
│   ├── favicon.svg
│   └── ...
├── App.tsx             # Asosiy App komponenti
├── index.tsx           # Entry point
├── index.html          # HTML template
└── vite.config.ts      # Vite konfiguratsiya
```

---

## 🎨 Xususiyatlar

### Xizmatlar

1. **Avtomatlashtirish** - CRM tizimlari orqali biznes jarayonlarini optimallashtirish
2. **Savdo Bo'limi** - Professional sotuv jamoasini qurish va rivojlantirish
3. **Marketing** - SMM va targeting orqali mijozlar jalb qilish

### Qadriyatlar

- **Halollik** - Shaffof va ochiq hamkorlik
- **Natija** - Real ko'rsatkichlar bilan ishlash
- **Tartib** - Tizimli va intizomli yondashuv

---

## 🔒 Xavfsizlik

- Environment variables `.env.local` da saqlanadi (git ga yuklanmaydi)
- Input validatsiya barcha formalarda
- XSS himoyasi
- HTTPS orqali ishlatish tavsiya etiladi

---

## 🤝 Hissa Qo'shish

1. Repository ni fork qiling
2. Feature branch yarating (`git checkout -b feature/AmazingFeature`)
3. O'zgarishlarni commit qiling (`git commit -m 'Add some AmazingFeature'`)
4. Branch ga push qiling (`git push origin feature/AmazingFeature`)
5. Pull Request oching

---

## 📄 Litsenziya

© 2026 Sarbon. Barcha huquqlar himoyalangan.

---

## 📞 Kontakt

- **Telefon:** +998 (91) 286-66-99
- **Email:** sarbonorganization@gmail.com
- **Manzil:** Farg'ona, O'zbekiston
- **Telegram:** [@sarbon_agency](https://t.me/sarbon_agency)
- **Instagram:** [@sarbonagency](https://www.instagram.com/sarbonagency)

---

<div align="center">
  Made with ❤️ by Sarbon Team
</div>
