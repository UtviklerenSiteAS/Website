# 🎨 Utvikleren AS - Designsystem Guide

## ✅ Hva er satt opp

### Installert:
- ✅ **Tailwind CSS v4** - Moderne styling framework
- ✅ **Framer Motion** - Animasjoner og transitions
- ✅ **Inter & Poppins** - Google Fonts
- ✅ **Light Modern Theme** - Rent, lyst design med neon-aksenter

---

## 🎨 Fargepalett

Din designsystem bruker følgende farger:

```css
--background: #FFFFFF      /* Hvit bakgrunn */
--foreground: #1A1A2E      /* Mørk tekst */
--primary: #6C63FF         /* Neon-blå (hovedfarge) */
--secondary: #8B5CF6       /* Elektrisk lilla */
--light: #F8F9FA           /* Lys grå bakgrunn */
--light-gray: #E9ECEF      /* Lysere grå */
--accent: #4A4A68          /* Mørkere grå tekst */
--border: #E0E0E0          /* Border farge */
```

### Bruk i Tailwind:

```tsx
<div className="bg-background">     {/* Hvit bakgrunn */}
<div className="bg-light">          {/* Lys grå bakgrunn */}
<div className="bg-primary">        {/* Neon-blå */}
<div className="bg-secondary">      {/* Lilla */}

<p className="text-foreground">     {/* Mørk tekst */}
<p className="text-primary">        {/* Blå tekst */}
<p className="text-accent">         {/* Grå tekst */}
```

---

## 🔤 Typografi

### Fonter:
- **Inter** - Brødtekst (`font-sans`)
- **Poppins** - Overskrifter (`font-heading`)

### Eksempler:

```tsx
{/* Overskrift med Poppins */}
<h1 className="font-heading text-5xl font-bold text-foreground">
  Overskrift
</h1>

{/* Tekst med Inter */}
<p className="font-sans text-lg text-accent/80">
  Dette er brødtekst
</p>

{/* Gradient tekst (neon-effekt) */}
<span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
  Neon tekst
</span>
```

---

## 🎭 Interaktivitet & Animasjoner

### Hover-effekter:

```tsx
{/* Scale + shadow på hover */}
<button className="transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(108,99,255,0.5)]">
  Klikk meg
</button>

{/* Farge-endring på hover */}
<div className="border-primary/20 hover:border-primary hover:bg-primary/10">
  Hover over meg
</div>

{/* Gradient overlay på hover */}
<div className="group relative overflow-hidden">
  <span className="relative z-10">Tekst</span>
  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100"></div>
</div>
```

### Framer Motion Animasjoner:

```tsx
import { motion } from "framer-motion";

{/* Fade in fra bunn */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Innhold
</motion.div>

{/* Animert loop (scroll-indikator) */}
<motion.div
  animate={{ y: [0, 10, 0] }}
  transition={{ duration: 1.5, repeat: Infinity }}
>
  ↓
</motion.div>
```

---

## 📐 Responsivt Design

### Breakpoints (Tailwind default):
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+

### Eksempler:

```tsx
{/* Mobile-first: column på mobil, row på desktop */}
<div className="flex flex-col sm:flex-row">
  ...
</div>

{/* 1 kolonne på mobil, 2 på tablet, 3 på desktop */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  ...
</div>

{/* Ulik padding basert på skjermstørrelse */}
<section className="px-4 sm:px-6 lg:px-12">
  ...
</section>

{/* Skjul/vis basert på skjermstørrelse */}
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>
```

---

## 🧩 Komponenter & Maler

### CTA-knapp (primær):

```tsx
<a
  href="#"
  className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(108,99,255,0.5)]"
>
  <span className="relative z-10">Klikk her</span>
  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100"></div>
</a>
```

### CTA-knapp (sekundær):

```tsx
<a
  href="#"
  className="rounded-full border-2 border-primary/50 px-8 py-4 text-lg font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/10"
>
  Klikk her
</a>
```

### Kort/Card:

```tsx
<div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-dark-lighter p-8 transition-all hover:scale-105 hover:border-primary hover:shadow-[0_0_30px_rgba(108,99,255,0.3)]">
  <h3 className="mb-4 font-heading text-2xl font-bold text-foreground">
    Tittel
  </h3>
  <p className="mb-6 text-accent/70">
    Beskrivelse av kortet
  </p>
  <span className="text-primary group-hover:text-secondary transition-colors">
    Les mer →
  </span>
</div>
```

### Animated Background Gradient:

```tsx
<div className="absolute inset-0 opacity-30">
  <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary blur-[120px]"></div>
  <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary blur-[120px]"></div>
</div>
```

---

## 🏗️ Struktureksempel

```tsx
<div className="min-h-screen bg-dark">
  {/* Hero Section */}
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-12">
    <div className="relative z-10 mx-auto max-w-6xl text-center">
      <h1 className="mb-6 font-heading text-5xl font-bold md:text-7xl">
        Overskrift
      </h1>
      <p className="mb-12 max-w-2xl text-lg text-accent/80">
        Beskrivelse
      </p>
      {/* CTA buttons */}
    </div>
  </section>

  {/* Content sections */}
  <section className="min-h-screen bg-dark-lighter px-4 py-24">
    <div className="mx-auto max-w-6xl">
      <h2 className="mb-6 font-heading text-4xl font-bold">
        Seksjon tittel
      </h2>
      {/* Content */}
    </div>
  </section>
</div>
```

---

## 🚀 Kom i gang

1. **Start utviklingsserver:**
   ```bash
   npm run dev
   ```

2. **Åpne i nettleser:**
   ```
   http://localhost:3000
   ```

3. **Rediger komponenter:**
   - `app/page.tsx` - Hovedside
   - `app/layout.tsx` - Layout wrapper
   - `app/globals.css` - Global styling

---

## 💡 Tips & Triks

### Custom scrollbar
Den er allerede konfigurert i `globals.css` med neon-blå scrollbar!

### Gradient text
```tsx
<span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
  Gradient tekst
</span>
```

### Neon glow effekt
```tsx
hover:shadow-[0_0_30px_rgba(108,99,255,0.5)]
```

### Opacity-modifikatorer
```tsx
bg-primary/20     /* 20% opacity */
text-accent/70    /* 70% opacity */
border-primary/50 /* 50% opacity */
```

---

## 📚 Ressurser

- [Tailwind CSS v4 Docs](https://tailwindcss.com)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Next.js Docs](https://nextjs.org/docs)

---

**Lykke til med Utvikleren AS! 🚀⚡**

