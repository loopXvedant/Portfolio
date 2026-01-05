import { User, Target, Award, Calendar } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 px-4"
      data-testid="section-about"
    >
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT: About content */}
        <div className="backdrop-blur-sm bg-card/60 border border-border/50 rounded-lg p-8 sm:p-12">
          {/* Title */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono">
              <span className="text-primary">./</span>about
            </h2>
          </div>

          {/* Text */}
          <div className="space-y-6 text-muted-foreground font-mono leading-relaxed">
            <p className="text-foreground">
              I’m a security researcher focused on web application security,
              API vulnerabilities, and authentication bypass techniques.
            </p>

            <p>
              My approach combines hands-on manual testing with custom tooling
              to uncover vulnerabilities that automated scanners often miss.
              I value responsible disclosure and practical remediation.
            </p>

            <p>
              Outside active testing, I contribute through technical write-ups,
              open-source tooling, and mentoring aspiring security researchers.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Target className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">
                100+
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                Vulnerabilities Reported
              </div>
            </div>

            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Award className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">
                25+
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                Hall of Fame Mentions
              </div>
            </div>

            <div className="p-4 rounded-md bg-background/50 border border-border/30">
              <Calendar className="w-5 h-5 text-primary mb-2" />
              <div className="text-2xl font-bold font-mono text-foreground">
                2+
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                Years Experience
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Photo */}
        <div className="flex justify-center md:justify-end">
          <div className="bg-card/50 border border-border/40 rounded-xl p-4">
            <img
              src="/profile.jpg"
              alt="Vedant Hore"
              className=" w-80 h-80 md:w-96 md:h-96 object-cover rounded-lg "
            />
          </div>
        </div>

      </div>
    </section>
  );
}
