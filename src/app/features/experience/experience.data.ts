import { Milestone } from './milestone.model';

/** Titles, dates and wording follow the CV. Newest first. */
export const MILESTONES: readonly Milestone[] = [
  {
    badge: 'Team Project',
    accent: true,
    ongoing: true,
    period: '2026 – Present',
    title: 'MediCare — Clinic Management System',
    organization: 'Team project — ASP.NET Core Web API and MVC',
    summary:
      "Clinic management system with role-based authentication and separate admin, doctor and patient dashboards. Built the admin area: dashboard, doctor management and specialization pages in the MVC application. Wired the admin pages to the team's Web API for doctors, patients and appointments, including the doctor approval and booking flows.",
    tags: ['ASP.NET Core MVC', 'ASP.NET Core Web API', 'EF Core', 'SQL Server'],
  },
  {
    badge: 'Freelance',
    accent: true,
    period: 'October 2026',
    title: '“Fas-ha” Pottery Workshop Website',
    organization: 'Freelance project',
    summary: 'Website for a pottery workshop business, rated 5/5 by the client.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    badge: 'Training',
    period: 'Completed Aug 2026',
    title: 'Full Stack .NET Development — ITI Summer Training',
    organization: 'Information Technology Institute',
    summary:
      'Intensive full-stack .NET track: C#, ASP.NET Core, Entity Framework Core and SQL Server.',
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server'],
  },
  {
    badge: 'Competition',
    accent: true,
    period: 'August 2026',
    title: 'ECPC — Egyptian Collegiate Programming Contest',
    organization: 'South Valley University team',
    summary:
      'Competed with the South Valley University team and received an Honorable Mention in the 2026 ICPC ECPC Qualifications.',
    tags: ['C++', 'Problem Solving'],
  },
  {
    badge: 'Training',
    period: 'July 2026',
    title: 'DEPI Round 5 — Full Stack .NET Web Developer',
    organization: 'Digital Egypt Pioneers Initiative (DEPI), Ministry of Communications and IT',
    summary: 'Accepted into the Software Development track.',
    tags: ['.NET', 'Software Development'],
  },
  {
    badge: 'University Project',
    accent: true,
    period: 'Mar – May 2026',
    title: 'Rescue It — Food Waste Reduction Platform',
    organization: 'University field project, full-stack web application',
    summary:
      'Platform connecting restaurants with customers and charities so surplus food is sold at a discount or donated. Designed and implemented both frontend and backend functionality, with a Node.js backend.',
    tags: ['Angular', 'TypeScript', 'Node.js', 'REST APIs'],
  },
  {
    badge: 'Freelance',
    accent: true,
    period: 'April 2026',
    title: 'Karma Wedding Planner',
    organization: 'Freelance project',
    summary:
      'Responsive site for browsing designs and booking requests, with direct WhatsApp contact.',
    tags: ['Angular', 'TypeScript', 'Bootstrap'],
  },
  {
    badge: 'Competition',
    accent: true,
    period: 'April 2026',
    title: 'IEEE Hackathon',
    organization: 'Top 10 teams, 4-day challenge',
    summary: 'Built a real-world solution with a team under time constraints.',
    tags: ['Team Collaboration'],
  },
  {
    badge: 'Training',
    period: 'Jan – Apr 2026',
    title: 'Web Development Training — NTI',
    organization: 'National Telecommunication Institute, Qena',
    summary: 'Modern web development concepts and hands-on responsive web application builds.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    badge: 'Project',
    accent: true,
    period: 'Jan – Feb 2026',
    title: 'El Garage — Car Service Platform',
    summary:
      "Web platform for requesting car maintenance without visiting a service center, with a workflow for vehicle pickup, service tracking and return delivery to the customer's location. Built the frontend and application functionality behind the request flow.",
    tags: ['Frontend', 'Responsive Design'],
  },
  {
    badge: 'Competition',
    accent: true,
    period: 'October 2025',
    title: 'South Star (Najm El Ganoub)',
    organization: 'Creativa Innovation Hub, MCIT',
    summary: 'Ranked in the top 10 of 60 participating teams with an innovative project idea.',
    tags: ['Team Collaboration'],
  },
  {
    badge: 'Training',
    period: 'Oct – Dec 2024',
    title: 'Object-Oriented Programming Training — ITIDA',
    organization: 'Information Technology Industry Development Agency, Qena',
    summary:
      'OOP fundamentals — encapsulation, inheritance, polymorphism and abstraction — through hands-on projects.',
    tags: ['OOP'],
  },
  {
    badge: 'Education',
    ongoing: true,
    period: '2023 – 2027 (expected)',
    title: 'B.Sc. in Computer Science',
    organization: 'Faculty of Computers and Information, South Valley University — Qena, Egypt',
  },
];
