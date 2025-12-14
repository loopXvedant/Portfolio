import { User, Target, Award, Calendar } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 px-4"
      data-testid="section-about"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-card/60 border border-border/50 rounded-md p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono">
              <span className="text-primary">./</span>about
            </h2>
          </div>

          <div className="space-y-6 text-muted-foreground font-mono leading-relaxed">
            <p className="text-foreground">
              Security researcher with a focus on web application security, 
              API vulnerabilities, and authentication bypass techniques.
            </p>
            
            <p>
              My approach combines manual testing methodology with custom tooling 
              to uncover vulnerabilities that automated scanners miss. 
              I believe in responsible disclosure and work closely with security 
              teams to ensure vulnerabilities are properly remediated.
            </p>

            <p>
              When I'm not hunting bugs, I contribute to the security community 
              through technical write-ups, open-source tools, and mentoring 
              aspiring researchers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Target className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">150+</div>
              <div className="text-sm text-muted-foreground font-mono">Vulnerabilities Reported</div>
            </div>
            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Award className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">25+</div>
              <div className="text-sm text-muted-foreground font-mono">Hall of Fame Mentions</div>
            </div>
            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Calendar className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">5+</div>
              <div className="text-sm text-muted-foreground font-mono">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
