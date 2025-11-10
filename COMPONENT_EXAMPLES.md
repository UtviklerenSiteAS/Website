# 🧩 Komponent Eksempler

Disse komponentene er allerede opprettet og klare til bruk!

## 📁 Filstruktur

```
components/
├── Button.tsx              - Knapper (primær, sekundær, ghost)
├── Card.tsx                - Kort/Cards med hover-effekter
├── Section.tsx             - Seksjonswrapper med tittel
├── AnimatedBackground.tsx  - Animert gradient-bakgrunn
└── index.ts                - Eksporterer alle komponenter
```

---

## 🎯 Button Component

### Import:
```tsx
import { Button } from '@/components';
// eller
import Button from '@/components/Button';
```

### Bruk:

```tsx
{/* Primær knapp */}
<Button variant="primary" size="lg" href="#contact">
  Kontakt oss
</Button>

{/* Sekundær knapp */}
<Button variant="secondary" size="md" onClick={() => alert('Klikk!')}>
  Les mer
</Button>

{/* Ghost knapp (transparent) */}
<Button variant="ghost" size="sm" href="/about">
  Om oss
</Button>
```

### Props:
- `variant`: `'primary'` | `'secondary'` | `'ghost'` (default: `'primary'`)
- `size`: `'sm'` | `'md'` | `'lg'` (default: `'md'`)
- `href`: String (optional) - gjør knappen til en `<a>` tag
- `onClick`: Function (optional) - kun for `<button>` tags
- `className`: String (optional) - ekstra CSS-klasser
- `children`: ReactNode - innhold i knappen

---

## 🃏 Card Component

### Import:
```tsx
import { Card } from '@/components';
```

### Bruk:

```tsx
{/* Enkel kort */}
<Card
  title="TrainAI"
  description="AI-drevet treningsapp for personlig coaching"
  link="/projects/trainai"
  linkText="Les mer →"
/>

{/* Kort med ikon */}
<Card
  title="Webapplikasjoner"
  description="Moderne og responsive webløsninger"
  icon={<IconCode size={32} />}
/>

{/* Kort med custom innhold */}
<Card
  title="Konsultering"
  description="Teknisk rådgivning og arkitektur"
>
  <ul className="mb-4 space-y-2 text-accent/70">
    <li>✓ Systemarkitektur</li>
    <li>✓ Teknologivalg</li>
    <li>✓ Kodegjennomgang</li>
  </ul>
</Card>
```

### Props:
- `title`: String (required)
- `description`: String (required)
- `link`: String (optional) - URL
- `linkText`: String (optional, default: `'Les mer →'`)
- `icon`: ReactNode (optional)
- `children`: ReactNode (optional)
- `className`: String (optional)

---

## 📦 Section Component

### Import:
```tsx
import { Section } from '@/components';
```

### Bruk:

```tsx
{/* Section med tittel og undertittel */}
<Section
  id="services"
  title="Våre Tjenester"
  subtitle="Vi tilbyr moderne digitale løsninger tilpasset dine behov"
  variant="light"
>
  <div className="grid gap-8 md:grid-cols-3">
    {/* Innhold her */}
  </div>
</Section>

{/* Section uten tittel */}
<Section id="contact" variant="dark">
  {/* Custom innhold */}
</Section>
```

### Props:
- `id`: String (optional) - HTML id for anchor links
- `title`: String (optional)
- `subtitle`: String (optional)
- `variant`: `'dark'` | `'light'` (default: `'dark'`)
- `children`: ReactNode (required)
- `className`: String (optional)

---

## 🌈 AnimatedBackground Component

### Import:
```tsx
import { AnimatedBackground } from '@/components';
```

### Bruk:

```tsx
<section className="relative min-h-screen">
  <AnimatedBackground />
  
  <div className="relative z-10">
    {/* Innhold her */}
  </div>
</section>
```

Ingen props - den legger bare til animerte gradient-bobler i bakgrunnen!

---

## 🎨 Komplett Eksempel

Her er et komplett eksempel som bruker alle komponentene:

```tsx
"use client";

import { Button, Card, Section, AnimatedBackground } from '@/components';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-dark">
      {/* Hero med animert bakgrunn */}
      <section className="relative flex min-h-screen items-center justify-center">
        <AnimatedBackground />
        
        <div className="relative z-10 text-center">
          <h1 className="mb-6 font-heading text-6xl font-bold text-foreground">
            Våre <span className="text-primary">Tjenester</span>
          </h1>
          <p className="mb-8 text-xl text-accent/80">
            Vi hjelper deg med alt fra konsept til lansering
          </p>
          <Button variant="primary" size="lg" href="#services">
            Se hva vi tilbyr
          </Button>
        </div>
      </section>

      {/* Tjenester-seksjon */}
      <Section
        id="services"
        title="Hva vi tilbyr"
        subtitle="Skreddersydde løsninger for moderne bedrifter"
        variant="light"
      >
        <div className="grid gap-8 md:grid-cols-3">
          <Card
            title="Webutvikling"
            description="Moderne og responsive webapplikasjoner bygget med Next.js, React og Tailwind CSS"
            link="/services/web"
          />
          
          <Card
            title="AI-løsninger"
            description="Integrer kunstig intelligens i din bedrift for å automatisere og optimalisere prosesser"
            link="/services/ai"
          />
          
          <Card
            title="Mobilapper"
            description="Native og cross-platform mobilapplikasjoner for iOS og Android"
            link="/services/mobile"
          />
        </div>
      </Section>

      {/* CTA-seksjon */}
      <Section
        id="cta"
        title="Klar til å starte?"
        subtitle="La oss ta en uforpliktende prat om ditt prosjekt"
        variant="dark"
      >
        <div className="flex justify-center gap-4">
          <Button variant="primary" size="lg" href="/contact">
            Kontakt oss
          </Button>
          <Button variant="secondary" size="lg" href="/portfolio">
            Se tidligere arbeid
          </Button>
        </div>
      </Section>
    </div>
  );
}
```

---

## 💡 Tips

### Grid layouts med Cards:

```tsx
{/* 1 kolonne mobil, 2 tablet, 3 desktop */}
<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
  <Card ... />
  <Card ... />
  <Card ... />
</div>
```

### Kombinere Buttons:

```tsx
<div className="flex flex-col sm:flex-row gap-4 justify-center">
  <Button variant="primary" size="lg">Primær handling</Button>
  <Button variant="secondary" size="lg">Sekundær handling</Button>
</div>
```

### Custom styling på komponenter:

```tsx
<Card
  title="Custom styling"
  description="Legg til egne klasser"
  className="bg-gradient-to-br from-primary/10 to-secondary/10"
/>
```

---

**Lykke til med å bygge! 🚀**

