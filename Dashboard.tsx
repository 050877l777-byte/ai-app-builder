import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Copy, Zap, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true, redirectPath: "/" });
  const [, setLocation] = useLocation();
  const [projectName, setProjectName] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Queries
  const { data: projects = [], isLoading } = trpc.projects.list.useQuery();

  // Mutations
  const createMutation = trpc.projects.create.useMutation({
    onSuccess: (result) => {
      toast.success("Project created successfully!");
      setProjectName("");
      setIsOpen(false);
      utils.projects.list.invalidate();
    },
    onError: (error) => {
      toast.error(`Failed to create project: ${error.message}`);
    },
  });

  const deleteMutation = trpc.projects.delete.useMutation({
    onSuccess: () => {
      toast.success("Project deleted successfully!");
      utils.projects.list.invalidate();
    },
    onError: (error) => {
      toast.error(`Failed to delete project: ${error.message}`);
    },
  });

  const duplicateMutation = trpc.projects.duplicate.useMutation({
    onSuccess: () => {
      toast.success("Project duplicated successfully!");
      utils.projects.list.invalidate();
    },
    onError: (error) => {
      toast.error(`Failed to duplicate project: ${error.message}`);
    },
  });

  const utils = trpc.useUtils();

  const handleCreateProject = () => {
    if (!projectName.trim()) {
      toast.error("Please enter a project name");
      return;
    }
    createMutation.mutate({ name: projectName, description: "" });
  };

  const handleDeleteProject = (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
      deleteMutation.mutate({ id });
    }
  };

  const handleDuplicateProject = (id: number) => {
    duplicateMutation.mutate({ id });
  };

  const handleEditProject = (id: number) => {
    setLocation(`/editor/${id}`);
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background cyber-grid flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <Zap className="w-8 h-8 text-accent" />
          </div>
          <p className="mt-4 text-muted-foreground">Loading your projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 glass">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center neon-glow">
              <Zap className="w-5 h-5 text-background" />
            </div>
            <span className="font-bold text-lg gradient-text">OM Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.name || "User"}
            </span>
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="text-foreground hover:text-accent"
            >
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-2">Your Projects</h1>
              <p className="text-muted-foreground">
                Create, manage, and deploy your AI-generated applications
              </p>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent text-background hover:bg-accent/90 neon-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">Create New Project</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Project Name</label>
                    <Input
                      placeholder="My Awesome App"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="mt-2 bg-background border-border text-foreground placeholder:text-muted-foreground"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleCreateProject();
                        }
                      }}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => setIsOpen(false)}
                      className="border-border text-foreground hover:bg-card"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateProject}
                      disabled={createMutation.isPending}
                      className="bg-accent text-background hover:bg-accent/90"
                    >
                      {createMutation.isPending ? "Creating..." : "Create"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Projects Grid */}
          {projects.length === 0 ? (
            <div className="glass p-12 rounded-xl text-center">
              <AlertCircle className="w-12 h-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No projects yet</h2>
              <p className="text-muted-foreground mb-6">
                Create your first project to get started with AI-powered app generation
              </p>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-accent text-background hover:bg-accent/90 neon-glow">
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="text-foreground">Create New Project</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Project Name</label>
                      <Input
                        placeholder="My Awesome App"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        className="mt-2 bg-background border-border text-foreground placeholder:text-muted-foreground"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleCreateProject();
                          }
                        }}
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        onClick={() => setIsOpen(false)}
                        className="border-border text-foreground hover:bg-card"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleCreateProject}
                        disabled={createMutation.isPending}
                        className="bg-accent text-background hover:bg-accent/90"
                      >
                        {createMutation.isPending ? "Creating..." : "Create"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="glass p-6 rounded-xl hover:hologram transition-all group cursor-pointer"
                  onClick={() => handleEditProject(project.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {project.description || "No description"}
                      </p>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDuplicateProject(project.id);
                        }}
                        className="text-accent hover:bg-accent/20"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProject(project.id);
                        }}
                        className="text-destructive hover:bg-destructive/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="px-2 py-1 rounded bg-accent/10 text-accent">
                      {project.status}
                    </span>
                    <span>
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
