import { Credential } from './credential.model';

export const CREDENTIALS: readonly Credential[] = [
  {
    type: 'certificate',
    title: '2026 ICPC ECPC Qualifications',
    issuer: 'ICPC Foundation & South Valley University',
    recipient: 'Mustafa Mohamed',
    description:
      'Honored in the Egyptian Collegiate Programming Contest (Day 8, August 2026) for algorithmic mastery, dynamic programming, and data structures under rigorous contest conditions.',
    icon: 'award',
    iconTone: 'blue',
    status: '🏅 Honorable Mention',
    statusTone: 'gold',
    tags: ['ICPC Contest', 'Algorithms', 'C++', 'Problem Solving'],
    certificate: {
      title: '2026 ICPC ECPC Qualifications — Honorable Mention',
      image: 'images/cert_icpc_ecpc.png',
      alt: '2026 ICPC ECPC Qualifications Certificate',
      pdf: 'images/cert_icpc_ecpc.pdf',
    },
  },
  {
    type: 'certificate',
    title: 'AI Literacy — Empower Yourself',
    issuer: 'Ministry of ICT Egypt & Microsoft',
    recipient: 'Mustafa Mohamed Abdalla',
    description:
      'Official certification authorized by the Advisor to the Minister of ICT and Microsoft Egypt General Manager, covering foundational AI technologies, intelligent tooling, and practical applications.',
    icon: 'monitor',
    iconTone: 'purple',
    status: '✅ Official Certified',
    statusTone: 'green',
    tags: ['Microsoft', 'MCIT Egypt', 'AI Literacy', 'Fast Lane'],
    certificate: {
      title: 'AI Literacy — MCIT Egypt & Microsoft',
      image: 'images/cert_mcit_ai.jpg',
      alt: 'AI Literacy Certificate - MCIT & Microsoft',
      pdf: 'images/cert_mcit_ai.pdf',
    },
  },
  {
    type: 'track',
    title: 'Enterprise Angular Architecture',
    issuer: 'Production SPA Engineering',
    recipient: 'Mustafa Mohamed Abdallah',
    description:
      'Designing modular, responsive user interfaces with reusable design tokens, typed services, performant routing, and strict code splitting.',
    icon: 'layers',
    iconTone: 'red',
    status: '⚡ Core Frontend Track',
    statusTone: 'blue',
    tags: ['Angular 17+', 'TypeScript', 'RxJS', 'Signals'],
    theme: 'angular',
    strengths: [
      {
        label: 'Signals & Standalone',
        text: 'Zero NgModule clutter, modern reactive state.',
      },
      {
        label: 'RxJS Architecture',
        text: 'Declarative data streams & clean HTTP handling.',
      },
      {
        label: 'Production Tested',
        text: 'Rescue IT (full-stack) & Karma Wedding Planner (freelance).',
      },
    ],
    link: {
      label: 'Explore Live Projects',
      sectionId: 'projects',
    },
  },
  {
    type: 'track',
    title: 'ASP.NET Core Web API',
    issuer: 'Full-Stack Backend Architecture',
    recipient: 'Mustafa Mohamed Abdallah',
    description:
      'Engineering scalable backends with C# and .NET Core, delivering clean database persistence, robust service contracts, and high-throughput endpoints.',
    icon: 'server',
    iconTone: 'purple',
    status: '🔧 Core Backend Track',
    statusTone: 'purple',
    tags: ['.NET Core', 'C#', 'EF Core', 'SQL Server'],
    theme: 'dotnet',
    strengths: [
      {
        label: 'RESTful Web APIs',
        text: 'Clean controllers, DTOs & HTTP middleware.',
      },
      {
        label: 'Entity Framework Core',
        text: 'Code-first migrations & SQL Server models.',
      },
      {
        label: 'Security & Auth',
        text: 'JWT bearer tokens, role validation & CORS.',
      },
    ],
    link: {
      label: 'View Backend Capabilities',
      sectionId: 'services',
    },
  },
];
