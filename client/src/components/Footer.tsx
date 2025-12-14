import { Terminal } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 px-4 border-t border-border/30" data-testid="footer">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
            <Terminal className="w-4 h-4 text-primary" />
            <span>sec_researcher</span>
          </div>
          
          <div className="text-muted-foreground/60 font-mono text-xs text-center sm:text-right">
            <span className="text-primary">$</span> Built with precision. {currentYear}
          </div>
        </div>
      </div>
    </footer>
  );
}
