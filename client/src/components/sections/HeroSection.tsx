import { ChevronDown, Shield, Bug, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4"
      data-testid="section-hero"
    >
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-primary">Offensive Security</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20">
            <Bug className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-primary">Bug Bounty</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 font-mono tracking-tight">
          <span className="text-foreground">Security</span>
          <span className="text-primary">.</span>
          <span className="text-foreground">Researcher</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-mono leading-relaxed">
          <span className="text-primary">$</span> Specializing in vulnerability research, 
          penetration testing, and responsible disclosure. 
          Finding the bugs others miss.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button
            variant="outline"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono group"
            data-testid="button-view-research"
          >
            <Lock className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
            View Research
          </Button>
          <Button
            variant="outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono"
            data-testid="button-contact"
          >
            Get in Touch
          </Button>
        </div>

        <div className="font-mono text-xs text-muted-foreground/60 space-y-1">
          <p><span className="text-primary">{'>'}</span> CVE discoveries | Hall of Fame mentions | Active researcher</p>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 hover:text-primary transition-colors animate-bounce"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
