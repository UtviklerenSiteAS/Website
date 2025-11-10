"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  useServices,
  useProjects,
  useTestimonials,
  useStats,
  useWhyChooseUs,
} from "@/hooks/useFirestoreData";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fetch data from Firebase
  const { services, loading: servicesLoading } = useServices();
  const { projects, loading: projectsLoading } = useProjects();
  const { testimonials, loading: testimonialsLoading } = useTestimonials();
  const { stats, loading: statsLoading } = useStats();
  const { items: whyChooseUsItems, loading: whyLoading } = useWhyChooseUs();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Takk for din henvendelse! Vi tar kontakt snart.");
  };

  // Get top 3 testimonials for header animation
  const topReviews = testimonials.slice(0, 3);
  const displayReviews = topReviews.length > 0 ? topReviews : [
    { id: "1", name: "Maria Olsen", role: "CEO, TechStart AS", rating: 5, text: "Fantastisk løsning som overgikk våre forventninger!" },
    { id: "2", name: "Johan Berg", role: "Gründer, FitnessPro", rating: 5, text: "Sømløst samarbeid og utmerket resultat!" },
    { id: "3", name: "Emma Larsen", role: "CMO, Style Studios", rating: 5, text: "Profesjonell, rask og kreativ!" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation with Reviews Banner */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Animated Reviews Ticker */}
        <div className="bg-gradient-to-r from-primary to-secondary overflow-hidden group">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-12 py-2 px-4 whitespace-nowrap group-hover:[animation-play-state:paused]"
          >
            {/* Duplicate reviews for seamless loop */}
            {[...displayReviews, ...displayReviews, ...displayReviews].map((review, index) => (
              <div key={index} className="flex items-center gap-3 text-white">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-300 text-sm">★</span>
                  ))}
                </div>
                <span className="text-sm font-medium">"{review.text}"</span>
                <span className="text-sm opacity-80">- {review.name}</span>
                <div className="h-4 w-px bg-white/30"></div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Main Navigation */}
        <nav className="bg-background/95 backdrop-blur-md border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary"></div>
                <span className="font-heading text-xl font-bold text-foreground">
                  Utvikleren.site AS
                </span>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden items-center gap-8 md:flex">
                <a href="#tjenester" className="text-accent transition-colors hover:text-primary">
                  Tjenester
                </a>
                <a href="#om-oss" className="text-accent transition-colors hover:text-primary">
                  Om oss
                </a>
                <a href="#prosjekter" className="text-accent transition-colors hover:text-primary">
                  Prosjekter
                </a>
                <a href="#kontakt" className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/50">
                  Kontakt oss
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden rounded-lg p-2 text-accent hover:bg-light transition-colors"
                aria-label="Toggle menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-border py-4"
              >
                <div className="flex flex-col gap-4">
                  <a
                    href="#tjenester"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-accent transition-colors hover:text-primary px-4 py-2 rounded-lg hover:bg-light"
                  >
                    Tjenester
                  </a>
                  <a
                    href="#om-oss"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-accent transition-colors hover:text-primary px-4 py-2 rounded-lg hover:bg-light"
                  >
                    Om oss
                  </a>
                  <a
                    href="#prosjekter"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-accent transition-colors hover:text-primary px-4 py-2 rounded-lg hover:bg-light"
                  >
                    Prosjekter
                  </a>
                  <a
                    href="#kontakt"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/50 mx-4"
                  >
                    Kontakt oss
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </nav>
      </motion.div>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6 lg:px-12">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
          ></motion.div>
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
          ></motion.div>
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mt-5">
              ✨ Innovasjon møter ekspertise
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 font-heading text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Vi skaper{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              digitale opplevelser
            </span>{" "}
            som engasjerer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mb-12 max-w-2xl text-lg text-accent md:text-xl"
          >
            Fra innovative AI-løsninger til moderne webapplikasjoner - vi
            transformerer ideer til virkelighet med teknologi i verdensklasse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href="#kontakt"
              className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
            >
              <span className="relative z-10">Start et prosjekt</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100"></div>
            </a>

            <a
              href="#prosjekter"
              className="rounded-full border-2 border-primary/30 bg-white px-8 py-4 text-lg font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/5"
            >
              Se våre prosjekter
            </a>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 grid grid-cols-3 gap-8 rounded-2xl border border-border bg-card-bg/50 p-8 backdrop-blur-sm"
          >
            {statsLoading ? (
              // Loading state
              <>
                {[1, 2, 3].map((i) => (
                  <div key={i}>
                    <div className="mb-2 h-10 w-20 animate-pulse rounded bg-primary/20"></div>
                    <div className="h-4 w-32 animate-pulse rounded bg-accent/20"></div>
                  </div>
                ))}
              </>
            ) : stats.length > 0 ? (
              // Firebase data
              stats.map((stat) => (
                <div key={stat.id}>
                  <div className="mb-2 font-heading text-4xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-accent">{stat.label}</div>
                </div>
              ))
            ) : (
              // Fallback data
              <>
                <div>
                  <div className="mb-2 font-heading text-4xl font-bold text-primary">
                    50+
                  </div>
                  <div className="text-sm text-accent">Prosjekter levert</div>
                </div>
                <div>
                  <div className="mb-2 font-heading text-4xl font-bold text-primary">
                    98%
                  </div>
                  <div className="text-sm text-accent">Kundetilfredshet</div>
                </div>
                <div>
                  <div className="mb-2 font-heading text-4xl font-bold text-primary">
                    5+
                  </div>
                  <div className="text-sm text-accent">År erfaring</div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="tjenester" className="relative bg-light px-4 py-24 sm:px-6 lg:px-12 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
          <div className="absolute bottom-20 left-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-4"
            >
              🎯 Hva vi kan gjøre for deg
            </motion.span>
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
              Våre tjenester
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-accent">
              Vi tilbyr en komplett pakke av digitale tjenester tilpasset dine behov
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesLoading ? (
              // Loading state
              [...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border bg-card-bg p-8 shadow-sm"
                >
                  <div className="mb-4 h-12 w-12 animate-pulse rounded bg-primary/20"></div>
                  <div className="mb-3 h-6 w-3/4 animate-pulse rounded bg-foreground/20"></div>
                  <div className="mb-4 h-16 w-full animate-pulse rounded bg-accent/20"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-accent/20"></div>
                    <div className="h-4 w-5/6 animate-pulse rounded bg-accent/20"></div>
                    <div className="h-4 w-4/6 animate-pulse rounded bg-accent/20"></div>
                  </div>
                </div>
              ))
            ) : services.length > 0 ? (
              // Firebase data
              services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  {/* Gradient border effect */}
                  <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-0 blur transition duration-500 group-hover:opacity-30"></div>
                  
                  {/* Popular badge for first service */}
                  {index === 0 && (
                    <div className="absolute -top-3 -right-3 z-10 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-1 text-xs font-bold text-white shadow-lg">
                      ⭐ Populær
                    </div>
                  )}

                  <div className="relative rounded-2xl border border-border bg-card-bg p-8 shadow-sm transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-2xl">
                    {/* Animated icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="mb-4 inline-block"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-4xl transition-colors group-hover:from-primary/20 group-hover:to-secondary/20">
                        {service.icon}
                      </div>
                    </motion.div>

                    <h3 className="mb-3 font-heading text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="mb-6 text-accent leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features list with enhanced styling */}
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 text-sm text-accent group/item"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs text-primary transition-colors group-hover/item:bg-primary group-hover/item:text-white">
                            ✓
                          </span>
                          <span className="group-hover/item:text-foreground transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Hover indicator */}
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      <span>Les mer</span>
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Fallback data
              [
                {
                  icon: "🚀",
                  title: "Webutvikling",
                  description:
                    "Moderne, responsive nettsider og webapplikasjoner bygget med Next.js, React og Tailwind CSS.",
                  features: ["SEO-optimalisert", "Lynrask ytelse", "Mobilvennlig"],
                },
                {
                  icon: "🤖",
                  title: "AI-løsninger",
                  description:
                    "Integrer kunstig intelligens i din bedrift for å automatisere prosesser og forbedre beslutninger.",
                  features: ["Machine Learning", "Chatbots", "Data analyse"],
                },
                {
                  icon: "📱",
                  title: "Mobilapper",
                  description:
                    "Native og cross-platform mobilapplikasjoner for iOS og Android med moderne brukeropplevelse.",
                  features: ["React Native", "Flutter", "Native iOS/Android"],
                },
                {
                  icon: "🎨",
                  title: "UI/UX Design",
                  description:
                    "Brukervennlig design som konverterer besøkende til kunder. Fra wireframes til ferdig design.",
                  features: ["Prototyping", "User testing", "Design systems"],
                },
                {
                  icon: "☁️",
                  title: "Cloud & DevOps",
                  description:
                    "Sikker hosting, CI/CD pipelines og skalerbare løsninger i skyen med AWS, Azure eller Vercel.",
                  features: ["Automatisering", "Monitorering", "Skalering"],
                },
                {
                  icon: "🛡️",
                  title: "Vedlikehold & Support",
                  description:
                    "Løpende support, oppdateringer og vedlikehold for å sikre at løsningen din alltid fungerer optimalt.",
                  features: ["24/7 support", "Sikkerhet", "Ytelsesoptimalisering"],
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  {/* Gradient border effect */}
                  <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-0 blur transition duration-500 group-hover:opacity-30"></div>
                  
                  {/* Popular badge for first service */}
                  {index === 0 && (
                    <div className="absolute -top-3 -right-3 z-10 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-1 text-xs font-bold text-white shadow-lg">
                      ⭐ Populær
                    </div>
                  )}

                  <div className="relative rounded-2xl border border-border bg-card-bg p-8 shadow-sm transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-2xl">
                    {/* Animated icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="mb-4 inline-block"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-4xl transition-colors group-hover:from-primary/20 group-hover:to-secondary/20">
                        {service.icon}
                      </div>
                    </motion.div>

                    <h3 className="mb-3 font-heading text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="mb-6 text-accent leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features list with enhanced styling */}
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 text-sm text-accent group/item"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs text-primary transition-colors group-hover/item:bg-primary group-hover/item:text-white">
                            ✓
                          </span>
                          <span className="group-hover/item:text-foreground transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Hover indicator */}
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      <span>Les mer</span>
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="mb-6 text-lg text-accent">
              Ikke sikker på hvilken tjeneste som passer best for deg?
            </p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
            >
              <span>La oss hjelpe deg</span>
              <span className="text-xl">💬</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative bg-background px-4 py-24 sm:px-6 lg:px-12 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-secondary/5 blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 text-sm font-semibold text-primary mb-4"
            >
              🏆 Din partner for suksess
            </motion.span>
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
              Hvorfor velge{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Utvikleren.site AS
              </span>
              ?
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-accent">
              Vi er mer enn bare en leverandør - vi er din dedikerte partner som investerer i din digitale suksess.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-2 mb-16">
            {/* Left Column - Main Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <div className="space-y-4">
                {whyLoading ? (
                  // Loading state
                  [...Array(4)].map((_, i) => (
                    <div key={i} className="rounded-xl border border-border bg-card-bg p-6">
                      <div className="flex gap-4">
                        <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-primary/20"></div>
                        <div className="flex-1">
                          <div className="mb-2 h-5 w-3/4 animate-pulse rounded bg-foreground/20"></div>
                          <div className="h-4 w-full animate-pulse rounded bg-accent/20"></div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : whyChooseUsItems.length > 0 ? (
                  // Firebase data
                  whyChooseUsItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 8 }}
                      className="group relative"
                    >
                      {/* Gradient line on left */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b from-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100"></div>
                      
                      <div className="rounded-xl border border-border bg-card-bg p-6 transition-all group-hover:border-primary/30 group-hover:shadow-lg">
                        <div className="flex gap-4">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-2xl transition-colors group-hover:from-primary/20 group-hover:to-secondary/20"
                          >
                            ✓
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="mb-2 font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-accent leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  // Fallback data
                  [
                    {
                      title: "Ekspertise i moderne teknologi",
                      description: "Vi holder oss oppdatert med de nyeste teknologiene og beste praksiser.",
                    },
                    {
                      title: "Skreddersydde løsninger",
                      description: "Hver bedrift er unik, og vi lager løsninger tilpasset dine spesifikke behov.",
                    },
                    {
                      title: "Transparent kommunikasjon",
                      description: "Du får alltid full innsikt i prosjektets fremdrift og utvikling.",
                    },
                    {
                      title: "Langsiktig partnerskap",
                      description: "Vi er med deg hele veien - fra idé til lansering og videre.",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 8 }}
                      className="group relative"
                    >
                      {/* Gradient line on left */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b from-primary to-secondary opacity-0 transition-opacity group-hover:opacity-100"></div>
                      
                      <div className="rounded-xl border border-border bg-card-bg p-6 transition-all group-hover:border-primary/30 group-hover:shadow-lg">
                        <div className="flex gap-4">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-2xl transition-colors group-hover:from-primary/20 group-hover:to-secondary/20"
                          >
                            ✓
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="mb-2 font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-accent leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Right Column - Visual Stats & Social Proof */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative space-y-6"
            >
              {/* Success Metrics */}
              <motion.div
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-secondary/5 p-8"
              >
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/10 blur-3xl"></div>
                <h3 className="relative mb-6 font-heading text-lg font-bold text-foreground">
                  📊 Våre resultater
                </h3>
                <div className="relative grid grid-cols-2 gap-6">
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className="mb-2 font-heading text-4xl font-bold text-primary"
                    >
                      98%
                    </motion.div>
                    <div className="text-sm text-accent">Kundetilfredshet</div>
                  </div>
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      className="mb-2 font-heading text-4xl font-bold text-primary"
                    >
                      50+
                    </motion.div>
                    <div className="text-sm text-accent">Prosjekter levert</div>
                  </div>
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                      className="mb-2 font-heading text-4xl font-bold text-primary"
                    >
                      100%
                    </motion.div>
                    <div className="text-sm text-accent">I tide levering</div>
                  </div>
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
                      className="mb-2 font-heading text-4xl font-bold text-primary"
                    >
                      5+
                    </motion.div>
                    <div className="text-sm text-accent">År erfaring</div>
                  </div>
                </div>
              </motion.div>

              {/* Certifications / Badges */}
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-card-bg p-8"
              >
                <h3 className="mb-6 font-heading text-lg font-bold text-foreground">
                  🏅 Sertifiseringer & Anerkjennelser
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: "🚀", label: "Next.js Expert" },
                    { icon: "⚛️", label: "React Certified" },
                    { icon: "🔥", label: "Firebase Partner" },
                    { icon: "☁️", label: "Cloud Architect" },
                    { icon: "🎨", label: "UX Design" },
                    { icon: "🔒", label: "Security Audit" },
                  ].map((cert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 p-4 text-center"
                    >
                      <div className="mb-2 text-3xl">{cert.icon}</div>
                      <div className="text-xs font-semibold text-accent">{cert.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-secondary/5 p-6"
              >
                <div className="space-y-4">
                  {[
                    { icon: "⚡", text: "Rask responstid", subtext: "< 24 timer" },
                    { icon: "🛡️", text: "Datasikkerhet", subtext: "GDPR-compliant" },
                    { icon: "💬", text: "Norsk support", subtext: "Hele veien" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl">
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{item.text}</div>
                        <div className="text-xs text-accent">{item.subtext}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-8 text-center md:p-12"
          >
            <h3 className="mb-4 font-heading text-3xl font-bold text-foreground">
              Klar til å ta neste steg?
            </h3>
            <p className="mb-8 text-lg text-accent">
              La oss diskutere hvordan vi kan hjelpe deg med å nå dine digitale mål.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.a
                href="#kontakt"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-shadow hover:shadow-xl hover:shadow-primary/50"
              >
                <span>Start et prosjekt</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
              <motion.a
                href="#prosjekter"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary/30 bg-white px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/5"
              >
                <span>Se case studies</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="prosjekter" className="bg-light px-4 py-24 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
              Våre prosjekter
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-accent">
              Se noen av løsningene vi har utviklet for våre kunder
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {projectsLoading ? (
              // Loading state
              [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-border bg-card-bg shadow-lg"
                >
                  <div className="h-48 animate-pulse bg-primary/20"></div>
                  <div className="p-8">
                    <div className="mb-3 h-6 w-3/4 animate-pulse rounded bg-foreground/20"></div>
                    <div className="mb-4 h-16 w-full animate-pulse rounded bg-accent/20"></div>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3].map((j) => (
                        <div key={j} className="h-6 w-16 animate-pulse rounded-full bg-light/50"></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : projects.length > 0 ? (
              // Firebase data
              projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card-bg shadow-lg transition-all hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} p-8`}>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="mb-3 font-heading text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-accent">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-light px-3 py-1 text-xs font-medium text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Fallback data
              [
                {
                  title: "TrainAI",
                  category: "AI & Machine Learning",
                  description:
                    "En intelligent treningsapp som bruker AI for å gi personlige treningsanbefalinger og ernæringsråd basert på brukerens mål og fremgang.",
                  tech: ["Next.js", "TensorFlow", "Firebase"],
                  gradient: "from-primary to-secondary",
                },
                {
                  title: "E-handel Platform",
                  category: "Webutvikling",
                  description:
                    "Komplett e-handelsløsning med real-time lager, betalingsintegrasjon og avansert produktfiltrering for en ledende norsk forhandler.",
                  tech: ["React", "Node.js", "Stripe"],
                  gradient: "from-secondary to-primary",
                },
                {
                  title: "Bookingsystem",
                  category: "SaaS",
                  description:
                    "Skybasert bookingsystem for frisørsalonger med kalender, SMS-varslinger og kundeadministrasjon. Brukes av 50+ salonger.",
                  tech: ["Vue.js", "Python", "AWS"],
                  gradient: "from-primary/80 to-secondary/80",
                },
                {
                  title: "Analytics Dashboard",
                  category: "Data & Analytics",
                  description:
                    "Sanntids dashboard for å visualisere forretningsdata med avanserte grafer, KPI-tracking og automatiske rapporter.",
                  tech: ["React", "D3.js", "GraphQL"],
                  gradient: "from-secondary/80 to-primary/80",
                },
              ].map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card-bg shadow-lg transition-all hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} p-8`}>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="mb-3 font-heading text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-accent">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-light px-3 py-1 text-xs font-medium text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background px-4 py-24 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
              Hva våre kunder sier
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-accent">
              Vi er stolte av tilbakemeldingene vi får fra våre fornøyde kunder
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonialsLoading ? (
              // Loading state
              [...Array(3)].map((_, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card-bg p-8 shadow-sm">
                  <div className="mb-4 flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <div key={j} className="h-5 w-5 animate-pulse rounded bg-primary/20"></div>
                    ))}
                  </div>
                  <div className="mb-6 space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-accent/20"></div>
                    <div className="h-4 w-full animate-pulse rounded bg-accent/20"></div>
                    <div className="h-4 w-3/4 animate-pulse rounded bg-accent/20"></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 animate-pulse rounded-full bg-primary/20"></div>
                    <div className="flex-1">
                      <div className="mb-1 h-4 w-24 animate-pulse rounded bg-foreground/20"></div>
                      <div className="h-3 w-32 animate-pulse rounded bg-accent/20"></div>
                    </div>
                  </div>
                </div>
              ))
            ) : testimonials.length > 0 ? (
              // Firebase data
              testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card-bg p-8 shadow-sm"
                >
                  <div className="mb-4 flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-xl text-primary">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="mb-6 text-accent italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-accent">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Fallback data
              [
                {
                  name: "Maria Olsen",
                  role: "CEO, TechStart AS",
                  text: "Utvikleren.site AS leverte en fantastisk løsning som overgikk våre forventninger. Deres ekspertise innen AI gjorde at vi kunne automatisere prosesser vi ikke trodde var mulig.",
                  rating: 5,
                },
                {
                  name: "Johan Berg",
                  role: "Gründer, FitnessPro",
                  text: "Samarbeidet med Utvikleren.site AS var sømløst. De forstod vår visjon og skapte en app som brukerne våre elsker. Kundetilfredsheten har økt med 40%!",
                  rating: 5,
                },
                {
                  name: "Emma Larsen",
                  role: "CMO, Style Studios",
                  text: "Profesjonell, rask og kreativ. De tok seg virkelig tid til å forstå våre behov og leverte en løsning som er både vakker og funksjonell. Anbefales på det varmeste!",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card-bg p-8 shadow-sm"
                >
                  <div className="mb-4 flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-xl text-primary">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="mb-6 text-accent italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-accent">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="relative bg-light px-4 py-24 sm:px-6 lg:px-12 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
          ></motion.div>
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
          ></motion.div>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 text-sm font-semibold text-primary mb-4"
            >
              💬 Vi svarer innen 24 timer
            </motion.span>
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              La oss starte noe{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                fantastisk
              </span>{" "}
              sammen
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-accent">
              Har du et prosjekt i tankene? Send oss en melding, så tar vi kontakt innen 24 timer.
            </p>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-accent">
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span>Gratis konsultasjon</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span>Ingen forpliktelser</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span>Rask respons</span>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="group relative">
                {/* Gradient glow effect */}
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-20 blur transition duration-500 group-hover:opacity-30"></div>
                
                <div className="relative rounded-2xl border border-border bg-card-bg p-8 shadow-xl md:p-12">
                  <h3 className="mb-6 font-heading text-2xl font-bold text-foreground">
                    Send oss en melding 💌
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                      >
                        <label
                          htmlFor="name"
                          className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground"
                        >
                          <span className="text-primary">👤</span>
                          Navn *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:scale-105"
                          placeholder="Ditt navn"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <label
                          htmlFor="email"
                          className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground"
                        >
                          <span className="text-primary">📧</span>
                          E-post *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:scale-105"
                          placeholder="din@epost.no"
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <label
                        htmlFor="message"
                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground"
                      >
                        <span className="text-primary">✍️</span>
                        Melding *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:scale-105"
                        placeholder="Fortell oss om ditt prosjekt... Jo mer informasjon, desto bedre kan vi hjelpe deg! 🚀"
                      />
                    </motion.div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-2xl hover:shadow-primary/50"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Send melding
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </span>
                    </motion.button>

                    <p className="text-center text-xs text-accent">
                      Ved å sende en melding godtar du vår{" "}
                      <a href="#" className="underline hover:text-primary">
                        personvernerklæring
                      </a>
                    </p>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Quick Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Response Time Card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-secondary/5 p-6"
              >
                <div className="mb-4 text-4xl">⚡</div>
                <h4 className="mb-2 font-heading text-lg font-bold text-foreground">
                  Rask respons
                </h4>
                <p className="text-sm text-accent">
                  Vi svarer på alle henvendelser innen 24 timer, ofte mye raskere!
                </p>
              </motion.div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <motion.a
                  href="mailto:kontakt@utvikleren.no"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card-bg p-4 transition-all hover:border-primary/50 hover:shadow-lg group"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl group-hover:bg-primary/20 transition-colors">
                    📧
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">E-post oss</div>
                    <div className="text-sm text-primary">kontakt@utvikleren.no</div>
                  </div>
                </motion.a>

                <motion.a
                  href="tel:+4712345678"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card-bg p-4 transition-all hover:border-primary/50 hover:shadow-lg group"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl group-hover:bg-primary/20 transition-colors">
                    📱
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Ring oss</div>
                    <div className="text-sm text-primary">+47 123 45 678</div>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card-bg p-4 transition-all hover:border-primary/50 hover:shadow-lg group"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl group-hover:bg-primary/20 transition-colors">
                    📍
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Besøk oss</div>
                    <div className="text-sm text-accent">Oslo, Norge</div>
                  </div>
                </motion.div>
              </div>

              {/* Availability */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-card-bg p-6"
              >
                <h4 className="mb-4 font-heading text-sm font-bold text-foreground">
                  Åpningstider
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-accent">Mandag - Fredag</span>
                    <span className="font-semibold text-foreground">09:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-accent">Helg</span>
                    <span className="text-accent">Stengt</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
                    <span className="text-primary">🟢</span>
                    <span className="text-sm font-semibold text-primary">
                      Tilgjengelig for chat nå!
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-secondary"></div>
                <span className="font-heading text-2xl font-bold text-foreground">
                  Utvikleren.site AS
                </span>
              </div>
              <p className="mb-4 text-accent">
                Vi skaper digitale opplevelser som engasjerer og inspirerer. Fra idé til lansering - vi er med deg hele veien.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-light text-accent transition-all hover:bg-primary hover:text-white"
                >
                  in
                </a>
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-light text-accent transition-all hover:bg-primary hover:text-white"
                >
                  𝕏
          </a>
          <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-light text-accent transition-all hover:bg-primary hover:text-white"
                >
                  IG
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-heading font-semibold text-foreground">
                Tjenester
              </h3>
              <ul className="space-y-2 text-sm text-accent">
                <li>
                  <a href="#tjenester" className="hover:text-primary">
                    Webutvikling
                  </a>
                </li>
                <li>
                  <a href="#tjenester" className="hover:text-primary">
                    AI-løsninger
                  </a>
                </li>
                <li>
                  <a href="#tjenester" className="hover:text-primary">
                    Mobilapper
                  </a>
                </li>
                <li>
                  <a href="#tjenester" className="hover:text-primary">
                    UI/UX Design
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-heading font-semibold text-foreground">
                Selskap
              </h3>
              <ul className="space-y-2 text-sm text-accent">
                <li>
                  <a href="#om-oss" className="hover:text-primary">
                    Om oss
                  </a>
                </li>
                <li>
                  <a href="#prosjekter" className="hover:text-primary">
                    Prosjekter
                  </a>
                </li>
                <li>
                  <a href="#kontakt" className="hover:text-primary">
                    Kontakt
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Karriere
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-accent">
            <p>© 2024-2025 Utvikleren.site AS. Alle rettigheter reservert.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
