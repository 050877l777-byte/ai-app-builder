import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Smartphone, Monitor, Send, Zap, ArrowLeft } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation, useRoute } from "wouter";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function Editor() {
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true, redirectPath: "/" });
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/editor/:projectId");
  const projectId = params?.projectId ? parseInt(params.projectId) : null;

  const [prompt, setPrompt] = useState("");
  const [devicePreview, setDevicePreview] = useState<"mobile" | "desktop">("desktop");
  const [chatMessage, setChatMessage] = useState("");

  // Queries
  const { data: project, isLoading: projectLoading } = trpc.projects.get.useQuery(
    { id: projectId! },
    { enabled: !!projectId }
  );

  const { data: messages = [] } = trpc.messages.list.useQuery(
    { projectId: projectId! },
    { enabled: !!projectId }
  );

  // Mutations
  const generateMutation = trpc.ai.generateApp.useMutation({
    onSuccess: (result) => {
      toast.success("App generated successfully!");
      // Update project with generated structure
      updateMutation.mutate({
        id: projectId!,
        name: result.name,
        config: result.config,
        pages: result.pages,
        components: result.components,
      });
      setPrompt("");
    },
    onError: (error) => {
      toast.error(`Failed to generate app: ${error.message}`);
    },
  });

  const updateMutation = trpc.projects.update.useMutation({
    onSuccess: () => {
      utils.projects.get.invalidate({ id: projectId! });
    },
    onError: (error) => {
      toast.error(`Failed to update project: ${error.message}`);
    },
  });

  const createMessageMutation = trpc.messages.create.useMutation({
    onSuccess: () => {
      utils.messages.list.invalidate({ projectId: projectId! });
      setChatMessage("");
    },
    onError: (error) => {
      toast.error(`Failed to send message: ${error.message}`);
    },
  });

  const generateResponseMutation = trpc.messages.generateResponse.useMutation({
    onSuccess: () => {
      utils.messages.list.invalidate({ projectId: projectId! });
    },
    onError: (error) => {
      toast.error(`Failed to generate response: ${error.message}`);
    },
  });

  const utils = trpc.useUtils();

  const handleGenerateApp = () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    generateMutation.mutate({
      prompt,
      projectName: project?.name,
    });
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }

    // Save user message
    createMessageMutation.mutate({
      projectId: projectId!,
      role: "user",
      content: chatMessage,
    });

    // Generate AI response
    generateResponseMutation.mutate({
      projectId: projectId!,
      userMessage: chatMessage,
    });
  };

  if (authLoading || projectLoading) {
    return (
      <div className="min-h-screen bg-background cyber-grid flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <Zap className="w-8 h-8 text-accent" />
          </div>
          <p className="mt-4 text-muted-foreground">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background cyber-grid flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Project not found</p>
          <Button onClick={() => setLocation("/dashboard")} className="bg-accent text-background">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const parsedConfig = project.config ? JSON.parse(project.config) : {};
  const parsedPages = project.pages ? JSON.parse(project.pages) : [];

  return (
    <div className="min-h-screen bg-background cyber-grid flex flex-col">
      {/* Header */}
      <nav className="relative z-10 border-b border-border/50 glass">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/dashboard")}
              className="text-muted-foreground hover:text-accent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-xl font-bold text-foreground">{project.name}</h1>
              <p className="text-xs text-muted-foreground">{project.status}</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 container py-6 grid grid-cols-4 gap-6">
        {/* Left Sidebar - Chat */}
        <div className="col-span-1 glass rounded-xl p-4 flex flex-col">
          <h2 className="font-semibold text-foreground mb-4">Chat Assistant</h2>
          
          {/* Messages */}
          <div className="flex-1 space-y-4 mb-4 overflow-y-auto max-h-96">
            {messages.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No messages yet. Start by describing your app or asking for modifications.
              </p>
            ) : (
              messages.map((msg, i) => (
                <div
                  key={i}
                  className={`text-sm p-3 rounded ${
                    msg.role === "user"
                      ? "bg-accent/20 text-foreground ml-2"
                      : "bg-card text-foreground mr-2"
                  }`}
                >
                  {msg.content}
                </div>
              ))
            )}
          </div>

          {/* Chat Input */}
          <div className="space-y-2">
            <Input
              placeholder="Ask for changes..."
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground text-sm"
            />
            <Button
              size="sm"
              onClick={handleSendMessage}
              disabled={generateResponseMutation.isPending}
              className="w-full bg-accent text-background hover:bg-accent/90"
            >
              <Send className="w-3 h-3 mr-2" />
              {generateResponseMutation.isPending ? "Sending..." : "Send"}
            </Button>
          </div>
        </div>

        {/* Center - Editor */}
        <div className="col-span-2">
          <Tabs defaultValue="generate" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-card border-border">
              <TabsTrigger value="generate">Generate</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>

            {/* Generate Tab */}
            <TabsContent value="generate" className="space-y-4">
              <div className="glass p-6 rounded-xl">
                <h3 className="font-semibold text-foreground mb-4">Generate App from Prompt</h3>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Describe your app idea... (e.g., 'Build a todo app with dark theme and neon accents')"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground min-h-32"
                  />
                  <Button
                    onClick={handleGenerateApp}
                    disabled={generateMutation.isPending}
                    className="w-full bg-accent text-background hover:bg-accent/90 neon-glow"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    {generateMutation.isPending ? "Generating..." : "Generate App"}
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Preview Tab */}
            <TabsContent value="preview" className="space-y-4">
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Live Preview</h3>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={devicePreview === "mobile" ? "default" : "outline"}
                      onClick={() => setDevicePreview("mobile")}
                      className={devicePreview === "mobile" ? "bg-accent text-background" : "border-border"}
                    >
                      <Smartphone className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={devicePreview === "desktop" ? "default" : "outline"}
                      onClick={() => setDevicePreview("desktop")}
                      className={devicePreview === "desktop" ? "bg-accent text-background" : "border-border"}
                    >
                      <Monitor className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className={`bg-background rounded border border-border p-4 ${
                  devicePreview === "mobile" ? "max-w-sm mx-auto" : ""
                }`}>
                  {parsedPages.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <p>No pages generated yet. Use the Generate tab to create your app.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {parsedPages.map((page: any, i: number) => (
                        <div key={i} className="p-4 bg-card rounded border border-border/50">
                          <h4 className="font-semibold text-foreground">{page.title}</h4>
                          <p className="text-sm text-muted-foreground">{page.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Code Tab */}
            <TabsContent value="code" className="space-y-4">
              <div className="glass p-6 rounded-xl">
                <h3 className="font-semibold text-foreground mb-4">Project JSON</h3>
                <pre className="bg-background p-4 rounded border border-border text-xs text-foreground overflow-auto max-h-96">
                  {JSON.stringify(
                    {
                      name: project.name,
                      config: parsedConfig,
                      pages: parsedPages,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Sidebar - Settings */}
        <div className="col-span-1 glass rounded-xl p-4">
          <h2 className="font-semibold text-foreground mb-4">Project Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Name</label>
              <Input
                value={project.name}
                onChange={(e) => {
                  updateMutation.mutate({
                    id: project.id,
                    name: e.target.value,
                  });
                }}
                className="mt-2 bg-background border-border text-foreground"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Status</label>
              <div className="mt-2 px-3 py-2 bg-background border border-border rounded text-sm text-foreground">
                {project.status}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Created</label>
              <div className="mt-2 px-3 py-2 bg-background border border-border rounded text-sm text-muted-foreground">
                {new Date(project.createdAt).toLocaleDateString()}
              </div>
            </div>

            <Button
              className="w-full bg-accent text-background hover:bg-accent/90 neon-glow"
              onClick={() => {
                toast.success("Deployment coming soon!");
              }}
            >
              Deploy Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
