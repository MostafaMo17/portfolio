import { Milestone } from './milestone.model';

export const MILESTONES: readonly Milestone[] = [
  {
    badge: 'Team Project',
    accent: true,
    ongoing: true,
    period: '2026 – Present',
    title: 'Full-Stack Developer — MediCare Clinic Management System',
    organization: 'Team project — ASP.NET Core Web API & MVC',
    summary:
      "Clinic management system with role-based authentication and separate admin, doctor and patient dashboards. Built the admin area (dashboard, doctor management and specialization pages) in the MVC application and wired it to the team's Web API for doctors, patients and appointments, including the doctor approval and booking flows.",
    tags: ['ASP.NET Core MVC', 'Web API', 'EF Core', 'SQL Server', 'Role-Based Auth'],
  },
  {
    badge: 'Training',
    period: 'Completed Aug 2026',
    title: 'Full Stack .NET Development — ITI Summer Training',
    organization: 'Information Technology Institute (ITI)',
    summary:
      'Intensive full-stack .NET track covering C#, ASP.NET Core, Entity Framework Core and SQL Server.',
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server'],
  },
  {
    badge: 'Global Contest',
    accent: true,
    period: 'August 2026',
    title: 'Contestant (Honorable Mention) — 2026 ICPC ECPC Qualifications',
    organization: 'ICPC Foundation & South Valley University - Qena',
    summary:
      'Participated in Day 8 of the Egyptian Collegiate Programming Contest qualifications, solving rigorous algorithmic challenges in C++ under strict time and memory constraints. Demonstrated deep problem-solving skills and competitive teamwork.',
    tags: ['Competitive Programming', 'Algorithms', 'Data Structures', 'C++'],
  },
  {
    badge: 'Training',
    period: 'July 2026',
    title: 'Full Stack .NET Web Developer — DEPI Round 5',
    organization: 'Digital Egypt Pioneers Initiative (DEPI), Ministry of Communications and IT',
    summary:
      'Accepted into the Software Development track of the Digital Egypt Pioneers Initiative, Round 5.',
    tags: ['.NET', 'Full-Stack', 'Software Development'],
  },
  {
    badge: 'Featured Project',
    accent: true,
    period: 'Mar – May 2026',
    title: 'Full-Stack Developer — Rescue IT',
    organization: 'University field project · Food waste reduction platform',
    summary:
      'Platform connecting restaurants with customers and charities so surplus food is sold at a discount or donated. Designed and implemented both the frontend and the backend, with a Node.js backend serving the listings and donation flows.',
    tags: ['Angular', 'TypeScript', 'Node.js', 'REST APIs', 'Responsive UI'],
  },
  {
    badge: 'Hackathon',
    period: 'April 2026',
    title: 'Top 10 Teams — IEEE Hackathon',
    organization: 'IEEE Student Branch Hackathon',
    summary:
      'Placed in the top 10 teams of a 4-day challenge. Collaborated in a high-intensity hackathon team, conceptualizing, prototyping, and deploying a complete responsive web application from scratch within 4 days. Led the frontend component development and integrated seamless UX workflows under tight pressure.',
    tags: ['Rapid Prototyping', 'Frontend Architecture', 'Team Collaboration', 'Git Workflow'],
  },
  {
    badge: 'Training',
    period: 'Jan – Apr 2026',
    title: 'Web Development Training — NTI',
    organization: 'National Telecommunication Institute, Qena',
    summary: 'Modern web development concepts and hands-on builds of responsive web applications.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    badge: 'Project',
    accent: true,
    period: 'Jan – Feb 2026',
    title: 'Frontend Developer — El Garage Car Service Platform',
    organization: 'Web platform for car maintenance requests',
    summary:
      "Web platform for requesting car maintenance without visiting a service center, with a workflow for vehicle pickup, service tracking and return delivery to the customer's location. Built the frontend and the application functionality behind the request flow.",
    tags: ['Frontend', 'Request Workflow', 'Responsive UI'],
  },
  {
    badge: 'Competition',
    accent: true,
    period: 'October 2025',
    title: 'Top 10 of 60 Teams — South Star (Najm El Ganoub)',
    organization: 'Creativa Innovation Hub, MCIT',
    summary: 'Ranked in the top 10 of 60 participating teams with an innovative project idea.',
    tags: ['Innovation', 'Pitching', 'Teamwork'],
  },
  {
    badge: 'Training',
    period: 'Oct – Dec 2024',
    title: 'Object-Oriented Programming Training — ITIDA',
    organization: 'Information Technology Industry Development Agency, Qena',
    summary:
      'OOP fundamentals (encapsulation, inheritance, polymorphism and abstraction) through hands-on projects.',
    tags: ['OOP', 'Encapsulation', 'Inheritance', 'Polymorphism'],
  },
  {
    badge: 'Academic',
    ongoing: true,
    period: '2023 – 2027 (expected)',
    title: 'B.Sc. in Computer Science',
    organization: 'Faculty of Computers and Information, South Valley University — Qena',
    summary:
      'Studying foundational computer science including Data Structures, Algorithms, Object-Oriented Programming (C++ & C#), Database Management Systems (SQL) and Software Engineering methodologies.',
    tags: ['Data Structures', 'Algorithms', 'OOP', 'DBMS'],
  },
];
