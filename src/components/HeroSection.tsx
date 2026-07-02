import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg"
    >
      {/* Ambient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent/10 rounded-full blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '1.5s' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className=" relative z-10 text-center px-4">
        <div
          className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8"
          style={{ animation: 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' }}
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-mono text-muted-foreground">
            Available for work · Accra, Ghana
          </span>
        </div>

        <h1
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6"
          style={{ animation: 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both' }}
        >
          <span className="text-foreground">Miracle</span>
          <br />
          <span className="gradient-text">Michael</span>
        </h1>

        <p
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animation: 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both' }}
        >
          Front-end developer with 4+ years building responsive web apps and 2.5+ years shipping
          React Native mobile experiences. I craft fast, accessible interfaces with React, Next.js &
          TypeScript.
        </p>

        <div
          className="flex items-center justify-center gap-4 mb-16 flex-wrap"
          style={{ animation: 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both' }}
        >
          {[
            { Icon: Github, href: 'https://github.com/michaelmiracle018', label: 'GitHub' },
            {
              Icon: Linkedin,
              href: 'https://linkedin.com/in/miraclemichael018/',
              label: 'LinkedIn',
            },
            {
              Icon: ExternalLink,
              href: 'https://miracle-site.netlify.app/',
              label: 'Personal site',
            },
            { Icon: Mail, href: 'mailto:miraclemichael022@gmail.com', label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="glass-card p-3 hover-glow group"
            >
              <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </a>
          ))}
        </div>

        <a
          href="#projects"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
          style={{ animation: 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s both' }}
        >
          <span className="text-sm font-mono">Scroll to explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
