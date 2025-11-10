"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useWhyChooseUs } from "@/hooks/useFirestoreData";
import { updateWhyChooseUs } from "@/lib/firestore";
import type { WhyChooseUs } from "@/lib/types";

export default function WhyChooseUsAdminPage() {
  const { items, loading } = useWhyChooseUs();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<WhyChooseUs>>({
    title: "",
    description: "",
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) {
      alert("Please select an item to edit");
      return;
    }
    try {
      await updateWhyChooseUs(editingId, formData);
      alert("Item updated successfully!");
      resetForm();
      window.location.reload();
    } catch (error) {
      alert("Error: " + (error as Error).message);
    }
  };

  const handleEdit = (item: WhyChooseUs) => {
    setEditingId(item.id);
    setFormData(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      order: 0,
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">
              Manage "Why Choose Us"
            </h1>
            <p className="text-accent">
              Update your value propositions and unique selling points
            </p>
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
              {editingId ? "Edit Item" : "Select an item to edit"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="Ekspertise i moderne teknologi"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="Description of this benefit..."
                  rows={4}
                  required
                />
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
                  disabled={!editingId}
                  className="flex-1 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:hover:scale-100"
                >
                  Update Item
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

            <div className="mt-6 rounded-xl border border-border bg-background p-4">
              <p className="text-sm text-accent">
                <strong>Note:</strong> These items appear in the "Why Choose Us" section
                of your homepage. Click on an item card to edit it.
              </p>
            </div>
          </motion.div>

          {/* List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Current Items ({items.length})
            </h2>
            {loading ? (
              <p className="text-accent">Loading...</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleEdit(item)}
                    className="cursor-pointer rounded-xl border border-border bg-card-bg p-6 transition-all hover:border-primary/50 hover:shadow-lg"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          ✓
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-sm text-accent">{item.description}</p>
                          <span className="mt-2 inline-block text-xs text-accent">
                            Order: {item.order}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(item);
                        }}
                        className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/20"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

