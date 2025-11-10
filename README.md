# 🚀 Utvikleren AS - Offisiell Nettside

En moderne, responsiv nettside bygget med Next.js, Tailwind CSS og Framer Motion.

## ✨ Funksjoner

- ⚡ **Next.js 16** - React framework med App Router
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework
- 🎭 **Framer Motion** - Smooth animasjoner og transitions
- ☀️ **Light Modern Theme** - Rent, lyst design med neon-aksenter
- 📱 **Fully Responsive** - Optimalisert for mobil, tablet og desktop
- ♿ **Accessible** - WCAG-kompatibel
- 🔤 **Google Fonts** - Inter (brødtekst) og Poppins (overskrifter)

## 🎨 Designsystem

### Fargepalett:
- **Bakgrunn:** `#FFFFFF` (Hvit)
- **Tekst:** `#1A1A2E` (Mørk)
- **Primær:** `#6C63FF` (Neon-blå)
- **Sekundær:** `#8B5CF6` (Elektrisk lilla)
- **Lys:** `#F8F9FA` (Lys grå)

### Typografi:
- **Overskrifter:** Poppins (400, 600, 700, 800)
- **Brødtekst:** Inter

Se [DESIGN_GUIDE.md](./DESIGN_GUIDE.md) for komplett designsystem-dokumentasjon.

## 🧩 Komponenter

Vi har bygget gjenbrukbare komponenter for rask utvikling:

- **Button** - Primær, sekundær og ghost variants
- **Card** - Interaktive kort med hover-effekter
- **Section** - Wrapper for seksjoner med automatisk spacing
- **AnimatedBackground** - Gradient-animasjoner

Se [COMPONENT_EXAMPLES.md](./COMPONENT_EXAMPLES.md) for brukseksempler.

## 🚀 Kom i gang

### Installer avhengigheter:

```bash
npm install
```

### Start utviklingsserver:

```bash
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

### Build for produksjon:

```bash
npm run build
npm start
```

## 📁 Prosjektstruktur

```
utvikleren-site/
├── app/
│   ├── layout.tsx          # Root layout med fonts
│   ├── page.tsx            # Hovedside
│   └── globals.css         # Global styling & design tokens
├── components/
│   ├── Button.tsx          # Knapper
│   ├── Card.tsx            # Kort/Cards
│   ├── Section.tsx         # Seksjoner
│   ├── AnimatedBackground.tsx
│   └── index.ts            # Component exports
├── public/                 # Statiske filer
├── DESIGN_GUIDE.md         # Designsystem-guide
└── COMPONENT_EXAMPLES.md   # Komponent-eksempler
```

## 🎯 Seksjoner på nettsiden

1. **Navigation** - Sticky header med smooth scroll
2. **Hero** - Hovedbanner med animerte former og statistikk
3. **Tjenester** - 6 tjenestekort med ikoner og funksjoner
4. **Why Choose Us** - 4 fordeler med Utvikleren AS
5. **Prosjekter** - Portfolio med TrainAI og andre prosjekter
6. **Testimonials** - Kundeomtaler og anmeldelser
7. **Kontakt** - Fungerende kontaktskjema med validering
8. **Footer** - Full footer med lenker og sosiale medier

## 🛠️ Teknologier

- **Framework:** Next.js 16
- **Styling:** Tailwind CSS v4
- **Animasjoner:** Framer Motion
- **TypeScript:** Full type safety
- **Fonts:** Google Fonts (Inter, Poppins)

## 📚 Dokumentasjon

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

## 🚢 Deploy

### Vercel (anbefalt):
```bash
npm run build
# Deploy til Vercel via GitHub eller CLI
```

### Andre platformer:
Prosjektet kan deployes til Netlify, Railway, eller enhver Node.js-hosting.

## 📝 Lisens

© 2024-2025 Utvikleren AS. Alle rettigheter reservert.

---

**Bygget med ❤️ av Utvikleren AS**
