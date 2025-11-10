"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function InitPage() {
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const sampleData = {
    services: [
      {
        icon: "🚀",
        title: "Webutvikling",
        description:
          "Moderne, responsive nettsider og webapplikasjoner bygget med Next.js, React og Tailwind CSS.",
        features: ["SEO-optimalisert", "Lynrask ytelse", "Mobilvennlig"],
        order: 0,
      },
      {
        icon: "🤖",
        title: "AI-løsninger",
        description:
          "Integrer kunstig intelligens i din bedrift for å automatisere prosesser og forbedre beslutninger.",
        features: ["Machine Learning", "Chatbots", "Data analyse"],
        order: 1,
      },
      {
        icon: "📱",
        title: "Mobilapper",
        description:
          "Native og cross-platform mobilapplikasjoner for iOS og Android med moderne brukeropplevelse.",
        features: ["React Native", "Flutter", "Native iOS/Android"],
        order: 2,
      },
      {
        icon: "🎨",
        title: "UI/UX Design",
        description:
          "Brukervennlig design som konverterer besøkende til kunder. Fra wireframes til ferdig design.",
        features: ["Prototyping", "User testing", "Design systems"],
        order: 3,
      },
      {
        icon: "☁️",
        title: "Cloud & DevOps",
        description:
          "Sikker hosting, CI/CD pipelines og skalerbare løsninger i skyen med AWS, Azure eller Vercel.",
        features: ["Automatisering", "Monitorering", "Skalering"],
        order: 4,
      },
      {
        icon: "🛡️",
        title: "Vedlikehold & Support",
        description:
          "Løpende support, oppdateringer og vedlikehold for å sikre at løsningen din alltid fungerer optimalt.",
        features: ["24/7 support", "Sikkerhet", "Ytelsesoptimalisering"],
        order: 5,
      },
    ],
    projects: [
      {
        title: "TrainAI",
        category: "AI & Machine Learning",
        description:
          "En intelligent treningsapp som bruker AI for å gi personlige treningsanbefalinger og ernæringsråd basert på brukerens mål og fremgang.",
        tech: ["Next.js", "TensorFlow", "Firebase"],
        gradient: "from-primary to-secondary",
        order: 0,
      },
      {
        title: "E-handel Platform",
        category: "Webutvikling",
        description:
          "Komplett e-handelsløsning med real-time lager, betalingsintegrasjon og avansert produktfiltrering for en ledende norsk forhandler.",
        tech: ["React", "Node.js", "Stripe"],
        gradient: "from-secondary to-primary",
        order: 1,
      },
      {
        title: "Bookingsystem",
        category: "SaaS",
        description:
          "Skybasert bookingsystem for frisørsalonger med kalender, SMS-varslinger og kundeadministrasjon. Brukes av 50+ salonger.",
        tech: ["Vue.js", "Python", "AWS"],
        gradient: "from-primary/80 to-secondary/80",
        order: 2,
      },
      {
        title: "Analytics Dashboard",
        category: "Data & Analytics",
        description:
          "Sanntids dashboard for å visualisere forretningsdata med avanserte grafer, KPI-tracking og automatiske rapporter.",
        tech: ["React", "D3.js", "GraphQL"],
        gradient: "from-secondary/80 to-primary/80",
        order: 3,
      },
    ],
    testimonials: [
      {
        name: "Maria Olsen",
        role: "CEO, TechStart AS",
        text: "Utvikleren.site AS leverte en fantastisk løsning som overgikk våre forventninger. Deres ekspertise innen AI gjorde at vi kunne automatisere prosesser vi ikke trodde var mulig.",
        rating: 5,
        order: 0,
      },
      {
        name: "Johan Berg",
        role: "Gründer, FitnessPro",
        text: "Samarbeidet med Utvikleren.site AS var sømløst. De forstod vår visjon og skapte en app som brukerne våre elsker. Kundetilfredsheten har økt med 40%!",
        rating: 5,
        order: 1,
      },
      {
        name: "Emma Larsen",
        role: "CMO, Style Studios",
        text: "Profesjonell, rask og kreativ. De tok seg virkelig tid til å forstå våre behov og leverte en løsning som er både vakker og funksjonell. Anbefales på det varmeste!",
        rating: 5,
        order: 2,
      },
    ],
    stats: [
      { value: "50+", label: "Prosjekter levert", order: 0 },
      { value: "98%", label: "Kundetilfredshet", order: 1 },
      { value: "5+", label: "År erfaring", order: 2 },
    ],
    whyChooseUs: [
      {
        title: "Ekspertise i moderne teknologi",
        description:
          "Vi holder oss oppdatert med de nyeste teknologiene og beste praksiser.",
        order: 0,
      },
      {
        title: "Skreddersydde løsninger",
        description:
          "Hver bedrift er unik, og vi lager løsninger tilpasset dine spesifikke behov.",
        order: 1,
      },
      {
        title: "Transparent kommunikasjon",
        description:
          "Du får alltid full innsikt i prosjektets fremdrift og utvikling.",
        order: 2,
      },
      {
        title: "Langsiktig partnerskap",
        description:
          "Vi er med deg hele veien - fra idé til lansering og videre.",
        order: 3,
      },
    ],
  };

  const initializeData = async () => {
    setLoading(true);
    setStatus("Starting initialization...");

    try {
      // Check if data already exists
      const checks = await Promise.all([
        getDocs(collection(db, "services")),
        getDocs(collection(db, "projects")),
        getDocs(collection(db, "testimonials")),
        getDocs(collection(db, "stats")),
        getDocs(collection(db, "whyChooseUs")),
      ]);

      const hasData = checks.some((snapshot) => !snapshot.empty);

      if (hasData) {
        const confirm = window.confirm(
          "Data already exists in Firebase. Do you want to add more sample data anyway?"
        );
        if (!confirm) {
          setStatus("Initialization cancelled.");
          setLoading(false);
          return;
        }
      }

      // Add services
      setStatus("Adding services...");
      for (const service of sampleData.services) {
        await addDoc(collection(db, "services"), service);
      }

      // Add projects
      setStatus("Adding projects...");
      for (const project of sampleData.projects) {
        await addDoc(collection(db, "projects"), project);
      }

      // Add testimonials
      setStatus("Adding testimonials...");
      for (const testimonial of sampleData.testimonials) {
        await addDoc(collection(db, "testimonials"), testimonial);
      }

      // Add stats
      setStatus("Adding stats...");
      for (const stat of sampleData.stats) {
        await addDoc(collection(db, "stats"), stat);
      }

      // Add whyChooseUs
      setStatus("Adding 'Why Choose Us' items...");
      for (const item of sampleData.whyChooseUs) {
        await addDoc(collection(db, "whyChooseUs"), item);
      }

      setStatus("✅ Successfully initialized all data!");
    } catch (error) {
      console.error("Error initializing data:", error);
      setStatus(`❌ Error: ${(error as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground">
            Initialize Firebase Data
          </h1>
          <p className="text-lg text-accent">
            Load sample data into your Firestore database
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-border bg-card-bg p-8"
        >
          <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
            What will be added:
          </h2>
          <ul className="mb-6 space-y-2 text-accent">
            <li className="flex items-center gap-2">
              <span className="text-primary">✓</span>6 Services
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">✓</span>4 Projects
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">✓</span>3 Testimonials
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">✓</span>3 Stats
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">✓</span>4 Why Choose Us items
            </li>
          </ul>

          <button
            onClick={initializeData}
            disabled={loading}
            className="w-full rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? "Initializing..." : "Initialize Data"}
          </button>

          {status && (
            <div className="mt-4 rounded-xl border border-border bg-background p-4">
              <p className="text-sm text-accent">{status}</p>
            </div>
          )}
        </motion.div>

        <div className="mt-6 flex gap-4">
          <Link
            href="/admin"
            className="inline-block rounded-full border-2 border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/5"
          >
            ← Back to Admin
          </Link>
          <Link
            href="/"
            className="inline-block rounded-full border-2 border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/5"
          >
            View Website
          </Link>
        </div>
      </div>
    </div>
  );
}

