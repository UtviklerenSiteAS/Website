"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useServices } from "@/hooks/useFirestoreData";
import { addService, updateService, deleteService } from "@/lib/firestore";
import type { Service } from "@/lib/types";

export default function ServicesAdminPage() {
  const { services, loading } = useServices();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Service>>({
    icon: "",
    title: "",
    description: "",
    features: ["", "", ""],
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateService(editingId, formData);
        alert("Service updated successfully!");
      } else {
        await addService(formData as Omit<Service, "id">);
        alert("Service added successfully!");
      }
      resetForm();
      window.location.reload();
    } catch (error) {
      alert("Error: " + (error as Error).message);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormData(service);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteService(id);
        alert("Service deleted successfully!");
        window.location.reload();
      } catch (error) {
        alert("Error: " + (error as Error).message);
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      icon: "",
      title: "",
      description: "",
      features: ["", "", ""],
      order: 0,
    });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...(formData.features || ["", "", ""])];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">
              Manage Services
            </h1>
            <p className="text-accent">Add, edit, or remove your services</p>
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
              {editingId ? "Edit Service" : "Add New Service"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Icon (emoji)
                </label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="🚀"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="Webutvikling"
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
                  placeholder="Service description..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Features (3 items)
                </label>
                {[0, 1, 2].map((i) => (
                  <input
                    key={i}
                    type="text"
                    value={formData.features?.[i] || ""}
                    onChange={(e) => updateFeature(i, e.target.value)}
                    className="mb-2 w-full rounded-xl border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                    placeholder={`Feature ${i + 1}`}
                    required
                  />
                ))}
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
                  {editingId ? "Update Service" : "Add Service"}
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
              Current Services ({services.length})
            </h2>
            {loading ? (
              <p className="text-accent">Loading...</p>
            ) : (
              services.map((service) => (
                <div
                  key={service.id}
                  className="rounded-xl border border-border bg-card-bg p-6"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{service.icon}</span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-foreground">
                          {service.title}
                        </h3>
                        <span className="text-xs text-accent">Order: {service.order}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(service)}
                        className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/20"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="rounded-lg bg-red-100 px-3 py-1 text-sm font-semibold text-red-600 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="mb-2 text-sm text-accent">{service.description}</p>
                  <ul className="space-y-1">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-xs text-accent">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

