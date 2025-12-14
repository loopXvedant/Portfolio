import { FileText, ExternalLink, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const articles = [
  {
    title: 'Exploiting Race Conditions in Modern Web Applications',
    description: 'A deep dive into race condition vulnerabilities, detection techniques, and exploitation methodologies.',
    date: '2024-12-01',
    tags: ['Race Conditions', 'Web Security'],
    link: 'https://example.com/article-1',
  },
  {
    title: 'OAuth 2.0 Security: Common Pitfalls and Mitigations',
    description: 'Comprehensive analysis of OAuth implementation flaws and how to identify them during security assessments.',
    date: '2024-11-15',
    tags: ['OAuth', 'Authentication'],
    link: 'https://example.com/article-2',
  },
  {
    title: 'Building Effective Recon Pipelines for Bug Bounty',
    description: 'Step-by-step guide to creating automated reconnaissance workflows that scale.',
    date: '2024-10-28',
    tags: ['Bug Bounty', 'Automation'],
    link: 'https://example.com/article-3',
  },
  {
    title: 'Server-Side Request Forgery: Beyond the Basics',
    description: 'Advanced SSRF exploitation techniques including cloud metadata abuse and internal service discovery.',
    date: '2024-10-10',
    tags: ['SSRF', 'Cloud Security'],
    link: 'https://example.com/article-4',
  },
];

export function ArticlesSection() {
  return (
    <section
      id="articles"
      className="relative py-24 px-4"
      data-testid="section-articles"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono">
              <span className="text-primary">./</span>articles
            </h2>
          </div>
          <Button
            variant="ghost"
            className="font-mono text-sm hidden sm:flex"
            asChild
          >
            <a
              href="https://example.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-all-articles"
            >
              Read all articles <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <a
              key={article.title}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block backdrop-blur-sm bg-card/60 border border-border/50 rounded-md p-6 hover-elevate group"
              data-testid={`card-article-${index}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-muted-foreground">
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              <h3 className="font-mono font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </h3>

              <p className="text-muted-foreground text-sm font-mono leading-relaxed mb-4">
                {article.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-xs bg-background/50 border-border/30"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button
            variant="outline"
            className="font-mono w-full"
            asChild
          >
            <a
              href="https://example.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-all-articles-mobile"
            >
              Read all articles <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
