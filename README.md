# Product — React Landing Page

HTML/CSS dan React (Vite) ga o'tkazilgan komponent.

## O'rnatish va ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ochiladi.

## Production build

```bash
npm run build
npm run preview
```

## Tuzilma

```
src/
  App.jsx          - asosiy komponent (header + hero bo'limi)
  index.css        - barcha stillar (dark mode bilan)
  main.jsx         - React entry point
  assets/
    logo.svg            - logotip (asl Group 190.svg o'rniga)
    hero-illustration.svg - hero rasm (asl amico1.png o'rniga)
```

## Eslatma

Asl loyihada `Group 190.svg` va `amico1.png` fayllari yo'q edi,
shuning uchun ularning o'rniga shu uslubga mos SVG illustratsiyalar
yaratildi (`src/assets/` papkasida). Agar haqiqiy rasmlaringiz bo'lsa,
ularni shu papkaga qo'yib, `App.jsx` dagi import yo'llarini almashtiring.

Dark mode tugmasi (🌙/☀️) `body` ga `dark` klassini qo'shib/o'chirib ishlaydi —
asl loyihadagi `darkModeToggle` button mantiqi bilan bir xil.
