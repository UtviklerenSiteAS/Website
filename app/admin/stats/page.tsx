"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useStats } from "@/hooks/useFirestoreData";
import { updateStats } from "@/lib/firestore";
import type { Stats } from "@/lib/types";

export default function StatsAdminPage() {
  const { stats, loading } = useStats();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Stats>>({
    value: "",
    label: "",
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) {
      alert("Please select a stat to edit");
      return;
    }
    try {
      await updateStats(editingId, formData);
      alert("Stat updated successfully!");
      resetForm();
      window.location.reload();
    } catch (error) {
      alert("Error: " + (error as Error).message);
    }
  };

  const handleEdit = (stat: Stats) => {
    setEditingId(stat.id);
    setFormData(stat);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      value: "",
      label: "",
      order: 0,
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">
              Manage Stats
            </h1>
            <p className="text-accent">Update your statistics (homepage hero section)</p>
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
              {editingId ? "Edit Stat" : "Select a stat to edit"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Value (e.g., "50+", "98%")
                </label>
                <input
                  type="text"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="50+"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Label
                </label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="Prosjekter levert"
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
                  Update Stat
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
                <strong>Note:</strong> Stats are typically limited to 3 items shown in the
                hero section. Click on a stat card to edit it.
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
              Current Stats ({stats.length})
            </h2>
            {loading ? (
              <p className="text-accent">Loading...</p>
            ) : (
              <div className="grid gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.id}
                    onClick={() => handleEdit(stat)}
                    className="cursor-pointer rounded-xl border border-border bg-card-bg p-6 transition-all hover:border-primary/50 hover:shadow-lg"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-2 font-heading text-3xl font-bold text-primary">
                          {stat.value}
                        </div>
                        <div className="text-sm text-accent">{stat.label}</div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(stat);
                        }}
                        className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/20"
                      >
                        Edit
                      </button>
                    </div>
                    <span className="text-xs text-accent">Order: {stat.order}</span>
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

