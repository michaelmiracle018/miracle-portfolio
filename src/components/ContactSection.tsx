import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowUpRight, Phone, MapPin } from 'lucide-react';

const ContactSection = () => {
  const containerRef = useScrollAnimation();

  return (
    <section id="contact" className="py-32 relative" ref={containerRef}>
      <div className=" px-4 text-center">
        <div className="animate-in-view">
          <span className="font-mono text-sm text-primary mb-4 block">// get in touch</span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            Let's build something <span className="gradient-text">amazing</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10 text-lg">
            Have a project in mind? I'd love to hear about it. Drop me a message and let's create
            something great together.
          </p>
        </div>

        <a
          href="mailto:miraclemichael022@gmail.com"
          className="animate-in-view stagger-1 inline-flex items-center gap-3 glass-card hover-glow glow-border px-8 py-4 text-lg font-medium group transition-all duration-500 hover:bg-primary/10"
        >
          <span className="text-foreground group-hover:text-primary transition-colors duration-300">
            miraclemichael022@gmail.com
          </span>
          <ArrowUpRight className="w-5 h-5 text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </a>

        <div className="animate-in-view stagger-2 mt-10 flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center text-sm text-muted-foreground font-mono">
          <span className="inline-flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            +233 599 007 961
          </span>
          <span className="inline-flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            +233 202 341 810
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Accra, Ghana
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
