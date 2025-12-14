import { Code, Database, Globe, Shield, Terminal, Wrench } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    title: 'Vulnerability Research',
    icon: Shield,
    skills: ['XSS', 'SQLi', 'SSRF', 'IDOR', 'Authentication Bypass', 'Business Logic Flaws', 'Race Conditions', 'Prototype Pollution'],
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'REST APIs', 'GraphQL', 'WebSockets', 'OAuth/OIDC'],
  },
  {
    title: 'Tools & Frameworks',
    icon: Wrench,
    skills: ['Burp Suite', 'OWASP ZAP', 'Nuclei', 'ffuf', 'SQLMap', 'Nmap', 'Metasploit', 'Wireshark'],
  },
  {
    title: 'Programming',
    icon: Code,
    skills: ['Python', 'Go', 'Bash', 'JavaScript', 'Ruby', 'C', 'Rust'],
  },
  {
    title: 'Infrastructure',
    icon: Database,
    skills: ['Linux', 'Docker', 'AWS', 'GCP', 'Kubernetes', 'CI/CD', 'Nginx', 'PostgreSQL'],
  },
  {
    title: 'Methodologies',
    icon: Terminal,
    skills: ['OWASP Top 10', 'PTES', 'OSSTMM', 'Bug Bounty', 'Red Teaming', 'Threat Modeling', 'Code Review'],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 px-4"
      data-testid="section-skills"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Code className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono">
            <span className="text-primary">./</span>skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="backdrop-blur-sm bg-card/60 border border-border/50 rounded-md p-6 hover-elevate"
              data-testid={`card-skill-${index}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <category.icon className="w-5 h-5 text-primary" />
                <h3 className="font-mono font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="font-mono text-xs bg-background/50 border-border/30"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
