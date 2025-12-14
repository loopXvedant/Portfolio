import { Mail, MapPin, Send } from 'lucide-react';
import { SiGithub, SiLinkedin, SiTwitter } from 'react-icons/si';
import { Button } from '@/components/ui/button';

const socialLinks = [
  {
    name: 'GitHub',
    icon: SiGithub,
    url: 'https://github.com',
    username: '@sec_researcher',
  },
  {
    name: 'Twitter',
    icon: SiTwitter,
    url: 'https://twitter.com',
    username: '@sec_researcher',
  },
  {
    name: 'LinkedIn',
    icon: SiLinkedin,
    url: 'https://linkedin.com',
    username: 'Security Researcher',
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 px-4"
      data-testid="section-contact"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-card/60 border border-border/50 rounded-md p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Send className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono">
              <span className="text-primary">./</span>contact
            </h2>
          </div>

          <p className="text-muted-foreground font-mono leading-relaxed mb-8 max-w-2xl">
            Interested in security research collaboration, responsible disclosure coordination, 
            or just want to connect? Feel free to reach out.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="flex items-start gap-4 p-4 rounded-md bg-background/50 border border-border/30">
              <Mail className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground font-mono mb-1">Email</div>
                <a
                  href="mailto:security@example.com"
                  className="font-mono text-foreground hover:text-primary transition-colors"
                  data-testid="link-email"
                >
                  security@example.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-md bg-background/50 border border-border/30">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground font-mono mb-1">Location</div>
                <span className="font-mono text-foreground">Remote / Worldwide</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border/30 pt-8">
            <div className="text-sm text-muted-foreground font-mono mb-4">Connect</div>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="outline"
                  className="font-mono"
                  asChild
                >
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`link-social-${social.name.toLowerCase()}`}
                  >
                    <social.icon className="w-4 h-4 mr-2" />
                    {social.name}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-border/30">
            <p className="text-xs text-muted-foreground/60 font-mono text-center">
              <span className="text-primary">$</span> PGP key available upon request for encrypted communications
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
