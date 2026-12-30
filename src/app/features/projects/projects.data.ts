import { Project } from './project.model';

/** Strongest first. */
export const PROJECTS: readonly Project[] = [
  {
    title: 'MediCare — Clinic Management System',
    category: 'Healthcare',
    badge: 'Team Project',
    description:
      'Clinic management system with role-based authentication and separate admin, doctor and patient dashboards.',
    preview: {
      type: 'gallery',
      title: 'MediCare screenshots',
      shots: [
        {
          label: 'Admin',
          src: 'images/medicare-admin.webp',
          alt: 'MediCare admin dashboard with doctor, patient and appointment totals, a chart of appointments per day and doctors waiting for approval',
          width: 1440,
          height: 900,
        },
        {
          label: 'Doctor',
          src: 'images/medicare-doctor.webp',
          alt: "MediCare doctor dashboard with today's schedule, appointments this week and recent medical records",
          width: 1440,
          height: 900,
        },
        {
          label: 'Patient',
          src: 'images/medicare-patient.webp',
          alt: 'MediCare patient home with the next visit, upcoming and completed appointments and a button to book a visit',
          width: 1440,
          height: 900,
        },
        {
          label: 'Overview',
          src: 'images/medicare-overview.png',
          alt: 'MediCare appointment workflow from doctor search to prescription, API architecture and project roadmap',
          width: 1920,
          height: 1080,
        },
      ],
    },
    highlights: [
      'Built the admin area: dashboard, doctor management and specialization pages in the MVC application',
      "Wired the admin pages to the team's Web API for doctors, patients and appointments",
      'Doctor approval and booking flows',
    ],
    tech: [
      'ASP.NET Core Web API',
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'SQL Server',
      'ASP.NET Identity',
      'JWT',
      'HTML/CSS/JavaScript',
    ],
    sourceUrl: 'https://github.com/MostafaMo17/Grad_DEPI',
    addressBar: 'github.com/MostafaMo17/Grad_DEPI',
  },
  {
    title: 'Rescue It — Food Waste Reduction Platform',
    category: 'Food Sustainability',
    badge: 'University Field Project',
    description:
      'Platform connecting restaurants with customers and charities so surplus food is sold at a discount or donated.',
    preview: {
      type: 'live',
      title: 'Rescue It live preview',
    },
    highlights: [
      'Full-stack web application',
      'Designed and implemented both frontend and backend functionality',
      'Node.js backend',
    ],
    tech: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    liveUrl: 'https://rescueit.vercel.app/',
    sourceUrl: 'https://github.com/MostafaMo17/Save_Food-Graduation_NTI',
    addressBar: 'rescueit.vercel.app',
  },
  {
    title: 'Karma Wedding Planner',
    category: 'Event Planning',
    badge: 'Freelance Project',
    description:
      'Responsive site for browsing wedding designs and sending booking requests, with direct WhatsApp contact.',
    preview: {
      type: 'live',
      title: 'Karma Wedding Planner live preview',
    },
    highlights: ['Browse designs', 'Booking requests', 'Direct WhatsApp contact'],
    tech: ['Angular', 'TypeScript', 'CSS3 / SCSS', 'Bootstrap', 'Responsive'],
    liveUrl: 'https://wedding-planner-iota-ivory.vercel.app/',
    sourceUrl: 'https://github.com/MostafaMo17/Wedding_Planner',
    addressBar: 'wedding-planner-iota-ivory.vercel.app',
  },
  {
    title: '“Fas-ha” Pottery Workshop Website',
    category: 'Creative Arts & Workshop',
    badge: 'Freelance · Rated 5/5',
    description: 'Website for a pottery workshop business (فُسحة), rated 5/5 by the client.',
    preview: {
      type: 'live',
      title: '“Fas-ha” Pottery Workshop live preview',
    },
    highlights: ['Paid freelance client', 'Arabic, right-to-left layout', 'Responsive design'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'RTL Layout', 'Vercel'],
    liveUrl: 'https://fosha-six.vercel.app/',
    sourceUrl: 'https://github.com/MostafaMo17/Fosha',
    addressBar: 'fosha-six.vercel.app',
  },
  {
    title: 'مفقوداتي — Campus Lost & Found',
    category: 'Campus Services',
    badge: 'Mobile App',
    description:
      'An Arabic campus app where students post, search and return lost items, with all data kept on-device.',
    preview: {
      type: 'image',
      src: 'images/campus-lost-found.png',
      alt: 'Campus Lost & Found home screen in Arabic with report counts, search, category filters and a list of sample reports',
      width: 2090,
      height: 1144,
      caption: 'App Screenshot',
      linkLabel: 'Open the full-size Campus Lost & Found screenshot in a new tab',
      position: 'right top',
    },
    highlights: [
      'Post lost or found items with place and category',
      'Search, filter and mark items as returned',
      'Local storage only, no backend or device sync',
    ],
    tech: ['Flutter', 'Dart', 'Material 3', 'shared_preferences', 'RTL Layout'],
    liveUrl: 'https://mostafamo17.github.io/Project_Flutter/',
    sourceUrl: 'https://github.com/MostafaMo17/Project_Flutter',
    addressBar: 'mostafamo17.github.io/Project_Flutter',
  },
];
