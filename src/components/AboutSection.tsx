import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Code2, Smartphone, Zap, Layers, Briefcase } from 'lucide-react';

const skills = [
  { icon: Code2, label: 'Web', desc: 'React, Next.js, Vue, Nuxt, TypeScript' },
  { icon: Smartphone, label: 'Mobile', desc: 'React Native, Expo, Native-Base' },
  { icon: Layers, label: 'State & Data', desc: 'Redux Toolkit, Zustand, Pinia, TanStack Query' },
  { icon: Zap, label: 'Performance', desc: 'SSR/ISR, code-splitting, caching, A11y' },
];

const experience = [
  {
    role: 'Senior Frontend Developer',
    company: 'SendAfrika Limited',
    period: '07/2022 – 10/2025',
    points: [
      'Built reusable React + TypeScript components optimized for performance across devices.',
      'Improved mobile accessibility by 30% and reduced page load time by 30%.',
      'Shipped KYC/KYB flows and SEO-optimized pages with Next.js SSR/ISR.',
    ],
  },
  {
    role: 'Mid-Level Mobile Developer',
    company: 'SendAfrika Limited',
    period: '08/2022 – 11/2025',
    points: [
      'Built the SendAfrika peer-to-peer payments app with React Native & Expo.',
      'Integrated payment APIs for local currencies and mobile money services.',
      'Owned Fastlane release pipelines for iOS (TestFlight) and Android (Play Console).',
    ],
  },
  {
    role: 'Mid-Level Frontend Developer',
    company: 'Credmap Vigilance',
    period: '05/2022 – 08/2025',
    points: [
      'Designed responsive User/Admin dashboards in Nuxt.js + SASS from Figma.',
      'Integrated secure payment gateways and robust auth mechanisms.',
      'Optimized API calls with caching, debouncing, and pagination (−20% load time).',
    ],
  },
];

const AboutSection = () => {
  const containerRef = useScrollAnimation();

  return (
    <section id="about" className="py-32 relative" ref={containerRef}>
      <div className=" px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Text */}
          <div>
            <div className="animate-in-view">
              <span className="font-mono text-sm text-primary mb-4 block">// about me</span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">
                Passion meets <span className="gradient-text">precision</span>
              </h2>
            </div>
            <div className="animate-in-view stagger-1 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm Miracle Michael, a front-end developer based in Accra, Ghana with 4+ years
                building responsive web apps and 2.5+ years shipping React Native mobile
                applications to iOS and Android.
              </p>
              <p>
                I've led responsive design strategies that boosted mobile accessibility by 30%,
                migrated sites to modern JavaScript frameworks, and developed robust, scalable code
                for high-traffic applications. I care about detail, clean code, and great UX.
              </p>
            </div>
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <div
                key={skill.label}
                className={`animate-in-view stagger-${i + 1} glass-card hover-glow p-6 group`}
              >
                <skill.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-semibold mb-1">{skill.label}</h3>
                <p className="text-sm text-muted-foreground">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience timeline */}
        <div className="animate-in-view mb-10">
          <span className="font-mono text-sm text-primary mb-4 block">// experience</span>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Where I've <span className="gradient-text">worked</span>
          </h3>
        </div>

        <div className="space-y-4">
          {experience.map((job, i) => (
            <div
              key={job.role + job.company}
              className={`animate-in-view stagger-${(i % 4) + 1} glass-card hover-glow p-6 sm:p-8`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h4 className="text-xl font-semibold flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-primary" />
                    {job.role}
                  </h4>
                  <p className="text-primary text-sm font-mono mt-1">{job.company}</p>
                </div>
                <span className="text-xs font-mono text-muted-foreground sm:text-right">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
