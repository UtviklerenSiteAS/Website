"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTestimonials } from "@/hooks/useFirestoreData";
import { addTestimonial, updateTestimonial, deleteTestimonial } from "@/lib/firestore";
import type { Testimonial } from "@/lib/types";

export default function TestimonialsAdminPage() {
  const { testimonials, loading } = useTestimonials();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Testimonial>>({
    name: "",
    role: "",
    text: "",
    rating: 5,
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateTestimonial(editingId, formData);
        alert("Testimonial updated successfully!");
      } else {
        await addTestimonial(formData as Omit<Testimonial, "id">);
        alert("Testimonial added successfully!");
      }
      resetForm();
      window.location.reload();
    } catch (error) {
      alert("Error: " + (error as Error).message);
    }
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setFormData(testimonial);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await deleteTestimonial(id);
        alert("Testimonial deleted successfully!");
        window.location.reload();
      } catch (error) {
        alert("Error: " + (error as Error).message);
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      role: "",
      text: "",
      rating: 5,
      order: 0,
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">
              Manage Testimonials
            </h1>
            <p className="text-accent">Add, edit, or remove customer testimonials</p>
          </div>
          <Link
            href="/admin"
            className="rounded-full border-2 border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:border-primary hover:bg-primary/5"
          >
            ← Back to Admin
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl border border-border bg-card-bg p-8"
          >
            <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
              {editingId ? "Edit Testimonial" : "Add New Testimonial"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Role/Company
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="CEO, Company Name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Testimonial Text
                </label>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="Their testimonial..."
                  rows={5}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Rating (1-5 stars)
                </label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({ ...formData, rating: parseInt(e.target.value) })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  required
                />
                <div className="mt-2 flex gap-1">
                  {[...Array(formData.rating || 5)].map((_, i) => (
                    <span key={i} className="text-xl text-primary">
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Order
                </label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({ ...formData, order: parseInt(e.target.value) })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
                >
                  {editingId ? "Update Testimonial" : "Add Testimonial"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border-2 border-border px-6 py-3 font-semibold text-foreground transition-all hover:scale-105"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </motion.div>

          {/* List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Current Testimonials ({testimonials.length})
            </h2>
            {loading ? (
              <p className="text-accent">Loading...</p>
            ) : (
              testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="rounded-xl border border-border bg-card-bg p-6"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-lg text-primary">
                          ★
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(testimonial)}
                        className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/20"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(testimonial.id)}
                        className="rounded-lg bg-red-100 px-3 py-1 text-sm font-semibold text-red-600 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="mb-4 text-sm italic text-accent">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-accent">{testimonial.role}</div>
                    </div>
                    <span className="text-xs text-accent">Order: {testimonial.order}</span>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

