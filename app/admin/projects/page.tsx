"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useProjects } from "@/hooks/useFirestoreData";
import { addProject, updateProject, deleteProject } from "@/lib/firestore";
import type { Project } from "@/lib/types";

export default function ProjectsAdminPage() {
  const { projects, loading } = useProjects();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    category: "",
    description: "",
    tech: ["", "", ""],
    gradient: "from-primary to-secondary",
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const dataToSave = {
        ...formData,
        tech: formData.tech?.filter((t) => t.trim() !== "") || [],
      };

      if (editingId) {
        await updateProject(editingId, dataToSave);
        alert("Project updated successfully!");
      } else {
        await addProject(dataToSave as Omit<Project, "id">);
        alert("Project added successfully!");
      }
      resetForm();
      window.location.reload();
    } catch (error) {
      alert("Error: " + (error as Error).message);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData({ ...project, tech: [...project.tech, "", "", ""] });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProject(id);
        alert("Project deleted successfully!");
        window.location.reload();
      } catch (error) {
        alert("Error: " + (error as Error).message);
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: "",
      description: "",
      tech: ["", "", ""],
      gradient: "from-primary to-secondary",
      order: 0,
    });
  };

  const updateTech = (index: number, value: string) => {
    const newTech = [...(formData.tech || ["", "", ""])];
    newTech[index] = value;
    setFormData({ ...formData, tech: newTech });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 font-heading text-4xl font-bold text-foreground">
              Manage Projects
            </h1>
            <p className="text-accent">Add, edit, or remove your portfolio projects</p>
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
              {editingId ? "Edit Project" : "Add New Project"}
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
                  placeholder="Project Name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Category
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                  placeholder="AI & Machine Learning"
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
                  placeholder="Project description..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Technologies (add as many as needed)
                </label>
                {[0, 1, 2, 3, 4].map((i) => (
                  <input
                    key={i}
                    type="text"
                    value={formData.tech?.[i] || ""}
                    onChange={(e) => updateTech(i, e.target.value)}
                    className="mb-2 w-full rounded-xl border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                    placeholder={`Technology ${i + 1} (optional)`}
                  />
                ))}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Gradient
                </label>
                <select
                  value={formData.gradient}
                  onChange={(e) => setFormData({ ...formData, gradient: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="from-primary to-secondary">Primary to Secondary</option>
                  <option value="from-secondary to-primary">Secondary to Primary</option>
                  <option value="from-primary/80 to-secondary/80">
                    Primary to Secondary (80%)
                  </option>
                  <option value="from-secondary/80 to-primary/80">
                    Secondary to Primary (80%)
                  </option>
                </select>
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
                  {editingId ? "Update Project" : "Add Project"}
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
              Current Projects ({projects.length})
            </h2>
            {loading ? (
              <p className="text-accent">Loading...</p>
            ) : (
              projects.map((project) => (
                <div
                  key={project.id}
                  className="overflow-hidden rounded-xl border border-border bg-card-bg"
                >
                  <div className={`h-24 bg-gradient-to-br ${project.gradient} p-4`}>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-foreground">
                          {project.title}
                        </h3>
                        <span className="text-xs text-accent">Order: {project.order}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(project)}
                          className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/20"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="rounded-lg bg-red-100 px-3 py-1 text-sm font-semibold text-red-600 hover:bg-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="mb-2 text-sm text-accent">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-light px-2 py-1 text-xs text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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

