"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground">
            Admin Panel
          </h1>
          <p className="text-lg text-accent">
            Manage your website content from here
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Services",
              description: "Manage your services offerings",
              href: "/admin/services",
              icon: "🚀",
            },
            {
              title: "Projects",
              description: "Add and edit your portfolio projects",
              href: "/admin/projects",
              icon: "💼",
            },
            {
              title: "Testimonials",
              description: "Manage customer testimonials",
              href: "/admin/testimonials",
              icon: "💬",
            },
            {
              title: "Stats",
              description: "Update your statistics",
              href: "/admin/stats",
              icon: "📊",
            },
            {
              title: "Why Choose Us",
              description: "Edit your value propositions",
              href: "/admin/why-choose-us",
              icon: "✨",
            },
            {
              title: "Initialize Data",
              description: "Load sample data into Firebase",
              href: "/admin/init",
              icon: "🔄",
            },
          ].map((item, index) => (
            <Link key={index} href={item.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer rounded-2xl border border-border bg-card-bg p-6 shadow-sm transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="mb-4 text-5xl">{item.icon}</div>
                <h2 className="mb-2 font-heading text-xl font-bold text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm text-accent">{item.description}</p>
              </motion.div>
            </Link>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 rounded-xl border border-border bg-card-bg p-6"
        >
          <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
            ⚠️ Important Security Notice
          </h3>
          <p className="text-sm text-accent">
            This admin panel is currently unprotected. Before deploying to production,
            you should add authentication (Firebase Auth, NextAuth, etc.) to secure these routes.
          </p>
        </motion.div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-block rounded-full border-2 border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/5"
          >
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

