import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Sparkles, Code2, Box, Palette } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    } else {
      window.location.href = getLoginUrl();
    }
  };

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 glass">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-background" />
            </div>
            <span className="font-bold text-lg gradient-text">OM Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={handleGetStarted}
              className="text-foreground hover:text-accent"
            >
              {isAuthenticated ? "Dashboard" : "Login"}
            </Button>
            <Button
              onClick={handleGetStarted}
              className="bg-accent text-background hover:bg-accent/90 neon-glow"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/50 bg-accent/10 mb-8">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">
              Revolutionary 2026+ Technology
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Parallel AI Agents</span>
            <br />
            Build Everything at Once
          </h1>

          {/* Subheading */}
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            One sentence. Four parallel AI agents. Websites, 3D scenes, app logic,
            and UI design generated simultaneously. Ship professional projects in
            minutes, not days.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="bg-accent text-background hover:bg-accent/90 neon-glow text-lg px-8"
            >
              Start Building Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent/50 text-foreground hover:bg-accent/10"
              onClick={() => alert("Demo coming soon!")}
            >
              Watch Demo
            </Button>
          </div>

          {/* Feature preview cards */}
          <div className="grid md:grid-cols-4 gap-4 mt-16">
            {[
              {
                icon: Code2,
                title: "Websites",
                desc: "React components with Tailwind CSS",
              },
              {
                icon: Box,
                title: "3D Scenes",
                desc: "Three.js powered graphics",
              },
              {
                icon: Palette,
                title: "UI Design",
                desc: "Professional design specs",
              },
              {
                icon: Zap,
                title: "App Logic",
                desc: "TypeScript application code",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass hologram p-6 rounded-xl text-center hover:scale-105 transition-transform"
              >
                <feature.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 container py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
            Why OM Builder?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Parallel Generation",
                desc: "All agents work simultaneously. Website, 3D scene, logic, and design all at once.",
                icon: Zap,
              },
              {
                title: "One Sentence Input",
                desc: "Describe your idea in natural language. AI agents understand context and generate complete projects.",
                icon: Sparkles,
              },
              {
                title: "Production Ready",
                desc: "Generated code is clean, typed, and ready for deployment. No post-processing needed.",
                icon: Code2,
              },
              {
                title: "Real-Time Visualization",
                desc: "Watch agents work in real-time. See progress, agent status, and live previews.",
                icon: Box,
              },
              {
                title: "Multi-Format Output",
                desc: "Export as React, HTML, 3D scenes, JSON, or TypeScript. Use anywhere.",
                icon: Palette,
              },
              {
                title: "AI-Powered Chat",
                desc: "Refine your project through conversation. Agents adapt based on your feedback.",
                icon: Zap,
              },
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-xl hover:hologram transition-all">
                <feature.icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 container py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
            How It Works
          </h2>

          <div className="space-y-8">
            {[
              {
                step: 1,
                title: "Describe Your Vision",
                desc: "Enter a natural language prompt describing what you want to build.",
              },
              {
                step: 2,
                title: "Agents Activate",
                desc: "Four parallel AI agents spring into action simultaneously.",
              },
              {
                step: 3,
                title: "Real-Time Generation",
                desc: "Watch as each agent generates their component in real-time.",
              },
              {
                step: 4,
                title: "Get Your Project",
                desc: "Receive complete, production-ready code in multiple formats.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-background font-bold neon-glow">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 container py-20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { number: "4x", label: "Faster Development" },
            { number: "100%", label: "Production Ready" },
            { number: "0ms", label: "Setup Time" },
          ].map((stat, i) => (
            <div key={i} className="glass p-8 rounded-xl">
              <div className="text-5xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container py-20">
        <div className="max-w-3xl mx-auto text-center glass hologram p-12 rounded-2xl">
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            Ready to Build the Future?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join creators and developers using parallel AI agents to ship projects
            faster than ever before.
          </p>
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="bg-accent text-background hover:bg-accent/90 neon-glow text-lg px-8"
          >
            Start Your First Project
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 glass mt-20">
        <div className="container py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Docs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Social</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>
              © 2026 OM Builder. Built with parallel AI agents for the future.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
