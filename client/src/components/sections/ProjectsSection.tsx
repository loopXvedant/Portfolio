import { FileCode, ExternalLink, GitBranch, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Authentication Bypass in Enterprise SSO',
    severity: 'Critical',
    description: 'Discovered a critical authentication bypass vulnerability in a widely-used enterprise SSO solution affecting thousands of organizations.',
    tags: ['Authentication', 'OAuth', 'SAML'],
    status: 'Disclosed',
  },
  {
    title: 'API Rate Limiting Bypass',
    severity: 'High',
    description: 'Identified a race condition in API rate limiting implementation allowing unlimited requests through parallel execution.',
    tags: ['API Security', 'Race Condition', 'DoS'],
    status: 'Patched',
  },
  {
  title: 'Hashed Password Cracker',
  severity: 'Tool',
  description: 'Custom-built password cracking utility for testing the strength of hashed credentials. Supports dictionary-based attacks to highlight poor password hygiene and insecure storage practices.',
  tags: ['Python', 'Red Team', 'Hash Analysis', 'Offensive Security'],
  status: 'Active',
  link: 'https://github.com/loopXvedant/Hashed-Password-Cracker',
  },
  {
    title: 'IDOR Chain to Account Takeover',
    severity: 'Critical',
    description: 'Chained multiple IDOR vulnerabilities to achieve full account takeover in a fintech application with 1M+ users.',
    tags: ['IDOR', 'Account Takeover', 'Fintech'],
    status: 'Disclosed',
  },
  {
  title: 'Rate Limiting Bypass in Authentication API',
  severity: 'Medium',
  description: 'Found missing rate limiting protections on authentication endpoints, allowing unlimited login and password reset attempts.',
  tags: ['Rate Limiting', 'Brute Force', 'API Security'],
  status: 'Disclosed',
  },

  {
  title: 'Password Reset Logic Flaw',
  severity: 'Medium',
  description: 'Identified a logic flaw in the password reset workflow that could be abused to verify account existence and potentially reset passwords under specific conditions.',
  tags: ['Authentication', 'Logic Flaw', 'Account Security'],
  status: 'Disclosed',
  },
];

const severityColors: Record<string, string> = {
  Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Tool: 'bg-primary/20 text-primary border-primary/30',
  Research: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 px-4"
      data-testid="section-projects"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
            <FileCode className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono">
            <span className="text-primary">./</span>research
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="backdrop-blur-sm bg-card/60 border border-border/50 rounded-md p-6 hover-elevate group"
              data-testid={`card-project-${index}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  {project.severity === 'Tool' ? (
                    <GitBranch className="w-4 h-4 text-primary" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-primary" />
                  )}
                  <Badge
                    variant="outline"
                    className={`font-mono text-xs ${severityColors[project.severity]}`}
                  >
                    {project.severity}
                  </Badge>
                </div>
                <Badge
                  variant="secondary"
                  className="font-mono text-xs bg-background/50"
                >
                  {project.status}
                </Badge>
              </div>

              <h3 className="font-mono font-semibold text-foreground mb-3 text-lg">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm font-mono leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-xs bg-background/50 border-border/30"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              {project.link && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="font-mono text-xs text-primary p-0 h-auto"
                  asChild
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View Project <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
