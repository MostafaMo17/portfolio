import { ExpertiseArea } from './expertise-area.model';

export const EXPERTISE_AREAS: readonly ExpertiseArea[] = [
  {
    icon: 'layers',
    title: 'Frontend Angular Architecture',
    description:
      'Developing enterprise-ready Single Page Applications (SPAs) leveraging Angular standalone components, Signals, RxJS reactive patterns, and strict TypeScript.',
    points: [
      'Reactive State Management (Signals & RxJS)',
      'Component Reusability & Clean Architecture',
      'Performance & Lazy-loading Optimization',
    ],
  },
  {
    icon: 'server',
    accent: true,
    title: 'Backend & .NET Web APIs',
    description:
      'Building RESTful APIs with ASP.NET Core and C#, integrating databases with Entity Framework, and designing solid full-stack integrations.',
    points: [
      'ASP.NET Core Web API & C#',
      'Entity Framework & Relational DBs (MySQL/SQL)',
      'Authentication, JWT & Secure Endpoints',
    ],
  },
  {
    icon: 'code',
    title: 'UI/UX & Modern Web Standards',
    description:
      'Transforming Figma designs into pixel-perfect, accessible, mobile-first responsive interfaces using Tailwind CSS, modern SCSS, and glassmorphism.',
    points: [
      'Mobile-First Responsive Layouts',
      'Figma to Pixel-Perfect Code',
      'Agile Collaboration & Git Version Control',
    ],
  },
];
