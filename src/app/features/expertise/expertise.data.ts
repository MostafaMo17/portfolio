import { ExpertiseArea } from './expertise-area.model';

export const EXPERTISE_AREAS: readonly ExpertiseArea[] = [
  {
    icon: 'layers',
    title: 'Frontend Development',
    description:
      'Responsive web interfaces with a foundation in Angular, TypeScript and modern CSS.',
    points: ['Angular & TypeScript', 'HTML5, CSS3 & JavaScript (ES6+)', 'Bootstrap & Tailwind CSS'],
  },
  {
    icon: 'server',
    accent: true,
    title: 'Backend & Databases',
    description:
      'Web applications and REST APIs in C# with ASP.NET Core and Entity Framework Core, and a Node.js backend for Rescue It.',
    points: ['ASP.NET Core MVC & Web API', 'Entity Framework Core', 'SQL Server & MySQL'],
  },
  {
    icon: 'code',
    title: 'Teamwork & Delivery',
    description:
      'Work built and delivered across team projects, training and paid freelance clients, including a client website rated 5/5.',
    points: ['Agile Development', 'Code Review', 'Team Collaboration with Git & GitHub'],
  },
];
