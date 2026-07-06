"use client";

import { useMemo, useState } from "react";
import { apiFetch, ApiError } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FormError } from "@/components/auth/auth-shell";

export interface ClientProject {
  id: string;
  name: string;
  description: string;
  status: "ACTIVE" | "ARCHIVED";
  createdAtLabel: string;
}

interface ProjectResponse {
  project: {
    id: string;
    name: string;
    description: string;
    status: "ACTIVE" | "ARCHIVED";
    createdAt: string;
  };
}

export function ProjectsManager({
  initialProjects,
  projectLimit,
  planName,
}: {
  initialProjects: ClientProject[];
  projectLimit: number | null;
  planName: string;
}) {
  const [projects, setProjects] = useState<ClientProject[]>(initialProjects);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const activeCount = useMemo(
    () => projects.filter((p) => p.status === "ACTIVE").length,
    [projects],
  );
  const atLimit = projectLimit !== null && activeCount >= projectLimit;

  async function createProject(event: React.FormEvent) {
    event.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      const { project } = await apiFetch<ProjectResponse>("/api/projects", {
        method: "POST",
        body: JSON.stringify({ name, description }),
      });
      setProjects((prev) => [
        {
          id: project.id,
          name: project.name,
          description: project.description,
          status: project.status,
          createdAtLabel: formatDate(project.createdAt),
        },
        ...prev,
      ]);
      setName("");
      setDescription("");
    } catch (err) {
      setCreateError(
        err instanceof ApiError ? err.message : "Could not create project",
      );
    } finally {
      setCreating(false);
    }
  }

  async function patchProject(id: string, data: Partial<ClientProject>) {
    setBusyId(id);
    try {
      const { project } = await apiFetch<ProjectResponse>(
        `/api/projects/${id}`,
        { method: "PATCH", body: JSON.stringify(data) },
      );
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                name: project.name,
                description: project.description,
                status: project.status,
              }
            : p,
        ),
      );
      setEditingId(null);
    } catch (err) {
      alert(err instanceof ApiError ? err.message : "Could not update project");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteProject(id: string) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setBusyId(id);
    try {
      await apiFetch(`/api/projects/${id}`, { method: "DELETE" });
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err instanceof ApiError ? err.message : "Could not delete project");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Create form */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={createProject} className="space-y-4">
            <FormError message={createError} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="project-name">Project name</Label>
                <Input
                  id="project-name"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marketing site"
                />
              </div>
              <div>
                <Label htmlFor="project-desc">Description (optional)</Label>
                <Input
                  id="project-desc"
                  maxLength={500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this project about?"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500">
                {projectLimit === null
                  ? `${activeCount} active projects`
                  : `${activeCount} of ${projectLimit} active projects used on the ${planName} plan`}
              </p>
              <Button type="submit" disabled={creating || atLimit}>
                {creating ? "Creating…" : "Create project"}
              </Button>
            </div>
            {atLimit && (
              <p className="text-xs text-amber-600">
                You&apos;ve reached your plan&apos;s active project limit.
                Archive a project or upgrade to add more.
              </p>
            )}
          </form>
        </CardContent>
      </Card>

      {/* List */}
      {projects.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="text-sm text-slate-500">
            No projects yet. Create your first one above.
          </p>
        </Card>
      ) : (
        <ul className="space-y-3">
          {projects.map((project) => (
            <li key={project.id}>
              <Card className="p-5">
                {editingId === project.id ? (
                  <EditRow
                    project={project}
                    busy={busyId === project.id}
                    onCancel={() => setEditingId(null)}
                    onSave={(data) => patchProject(project.id, data)}
                  />
                ) : (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-medium text-slate-900">
                          {project.name}
                        </p>
                        <Badge
                          tone={project.status === "ACTIVE" ? "green" : "slate"}
                        >
                          {project.status === "ACTIVE" ? "Active" : "Archived"}
                        </Badge>
                      </div>
                      {project.description && (
                        <p className="mt-1 truncate text-sm text-slate-500">
                          {project.description}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-slate-400">
                        Created {project.createdAtLabel}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busyId === project.id}
                        onClick={() => setEditingId(project.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={busyId === project.id}
                        onClick={() =>
                          patchProject(project.id, {
                            status:
                              project.status === "ACTIVE"
                                ? "ARCHIVED"
                                : "ACTIVE",
                          })
                        }
                      >
                        {project.status === "ACTIVE" ? "Archive" : "Restore"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        disabled={busyId === project.id}
                        onClick={() => deleteProject(project.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EditRow({
  project,
  busy,
  onCancel,
  onSave,
}: {
  project: ClientProject;
  busy: boolean;
  onCancel: () => void;
  onSave: (data: { name: string; description: string }) => void;
}) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ name, description });
      }}
      className="space-y-3"
    >
      <div>
        <Label htmlFor={`edit-name-${project.id}`}>Name</Label>
        <Input
          id={`edit-name-${project.id}`}
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor={`edit-desc-${project.id}`}>Description</Label>
        <Textarea
          id={`edit-desc-${project.id}`}
          rows={2}
          maxLength={500}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" disabled={busy}>
          {busy ? "Saving…" : "Save"}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
