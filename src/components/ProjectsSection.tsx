import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ProjectCard, { type Project } from './ProjectCard';
import nebulaImg from '@/assets/project-nebula.jpg';
import echoImg from '@/assets/project-echo.jpg';
import fluxImg from '@/assets/project-flux.jpg';

import hungryApp from '@/assets/img/Screenshot 2026-07-01 at 11.24.37 PM.png';
import miracleBlog from '@/assets/img/Screenshot 2026-07-01 at 11.24.50 PM.png';
import snapGram from '@/assets/img/Screenshot 2026-07-01 at 11.25.02 PM.png';
import brainWave from '@/assets/img/Screenshot 2026-07-01 at 11.25.13 PM.png';
import restaurantApp from '@/assets/img/restaurant_app.png';
import HooBank from '@/assets/img/Screenshot 2026-07-01 at 11.25.30 PM.png';

import EvoGym from '@/assets/img/Screenshot 2026-07-01 at 11.25.38 PM.png';
import XoraProject from '@/assets/img/Screenshot 2026-07-01 at 11.25.46 PM.png';
import gpt3 from '@/assets/img/Screenshot 2026-07-01 at 11.25.56 PM.png';
import cravve from '@/assets/img/Screenshot 2026-07-01 at 11.26.25 PM.png';
import EventFull from '@/assets/img/Screenshot 2026-07-01 at 11.26.41 PM.png';
import craftyFinishers from '@/assets/img/Screenshot 2026-07-01 at 11.27.11 PM.png';
import leadTribe from '@/assets/img/Screenshot 2026-07-01 at 11.27.19 PM.png';

const projects: Project[] = [
  {
    title: 'Order App',
    description:
      'A cross-border mobile payment and ordering platform featuring secure authentication, KYC/KYB verification, real-time push notifications, and integrated map views.',
    image: hungryApp,
    liveUrl: 'https://react-order-food-app.netlify.app/',
    repoUrl: 'https://github.com/michaelmiracle018/Complete_react_ordering_app',
  },
  {
    title: 'Miracle Blog',
    description:
      'A high-performance web platform built with Next.js, leveraging SSR/ISR to deliver lightning-fast content, optimized for SEO and accessibility.',
    image: miracleBlog,
    liveUrl: 'https://new-miracle-blog-git-main-michaelmiracle018s-projects.vercel.app/',
    repoUrl: 'https://github.com/michaelmiracle018/new_miracle_blog',
  },
  {
    title: 'Snap Gram',
    description:
      'A responsive social media dashboard using Nuxt.js and SASS, featuring interactive data visualization via Chart.js and secure payment integration.',
    image: snapGram,
    liveUrl: 'https://social-media-snapgram-3re2.vercel.app/sign-in',
    repoUrl: 'https://github.com/michaelmiracle018/social_media_snapgram',
  },
  {
    title: 'Brain Wave app',
    description:
      'A sleek, performance-oriented developer portfolio and AI project showcase, emphasizing modern motion design and accessible UI patterns.',
    image: brainWave,
    liveUrl: 'https://miracle-ai-project.vercel.app/',
    repoUrl: 'https://github.com/michaelmiracle018/miracle_ai_project',
  },
  {
    title: 'Restaurant App',
    description:
      'A digital storefront for the food service industry, allowing users to browse menus and manage orders through a smooth, user-centric purchasing journey.',
    image: restaurantApp,
    liveUrl: 'https://react-restuarant-site.netlify.app/',
    repoUrl: 'https://github.com/michaelmiracle018/react-restuarant-site',
  },
  {
    title: 'Hoo Bank',
    description:
      'A modern financial services landing page focusing on clean UI/UX, presenting investment information and service overviews in a professional, accessible layout.',
    image: HooBank,
    liveUrl: 'https://bank-project-six.vercel.app/',
    repoUrl: 'https://github.com/michaelmiracle018/bank_project',
  },
  {
    title: 'Gym Apo',
    description:
      'A fitness and wellness platform built with TypeScript, providing a structured interface for tracking gym programs and engaging with fitness content.',
    image: EvoGym,
    liveUrl: 'https://gym-typescript-628.pages.dev/',
    repoUrl: 'https://github.com/michaelmiracle018/gym_typescript',
  },
  {
    title: 'Xora Project',
    description:
      'A sophisticated landing page application showcasing high-end UI design, utilizing motion-driven elements and modular, scalable code.',
    image: XoraProject,
    liveUrl: 'https://xora-project-react.vercel.app/',
    repoUrl: 'https://github.com/michaelmiracle018/xora-project-react',
  },
  {
    title: 'GPT-3 Project',
    description:
      'A feature-rich landing page demonstrating modern AI-driven web patterns, highlighting interactive sections and responsive design.',
    image: gpt3,
    liveUrl: 'https://gpt3-nuxt-version.netlify.app/',
    repoUrl: 'https://github.com/michaelmiracle018/gpt3-nuxt-version',
  },
  {
    title: 'Cravve AI Project',
    description:
      'A digital platform for high-end content discovery, focusing on a visually striking interface and fluid navigation for a premium user experience.',
    image: cravve,
    liveUrl: 'https://www.cravve.app/',
    repoUrl: '#',
  },
  {
    title: 'EventFull Project',
    description:
      'A dynamic event management and coordination platform built with modern standards, offering a clean interface to discover and manage events.',
    image: EventFull,
    liveUrl: 'https://lily-work.vercel.app/',
    repoUrl: '#',
  },
  {
    title: 'Crafty Finishers Project',
    description:
      'A professional digital presence for a premium interior finishing and shop-fitting firm, effectively showcasing service offerings and project portfolios.',
    image: craftyFinishers,
    liveUrl: 'https://crafty-finishers-limited-newest.vercel.app/',
    repoUrl: '#',
  },
  {
    title: 'Lead Tribe Project',
    description:
      'A multi-location business networking and entrepreneur community platform designed to connect impact-driven leaders and foster professional growth.',
    image: leadTribe,
    liveUrl: 'https://leadtribe.africa/',
    repoUrl: '#',
  },
];

const ProjectsSection = () => {
  const containerRef = useScrollAnimation();

  return (
    <section id="projects" className="py-32 relative" ref={containerRef}>
      <div className=" px-4">
        <div className="animate-in-view mb-16">
          <span className="font-mono text-sm text-primary mb-4 block">// featured work</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Selected <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
