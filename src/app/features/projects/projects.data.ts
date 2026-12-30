import { Project } from './project.model';

export const PROJECTS: readonly Project[] = [
  {
    title: 'Rescue IT',
    category: 'Food Sustainability',
    badge: 'University Field Project',
    description:
      'A platform that connects surplus food from restaurants and stores with charities and people in need — cutting food waste while making meals accessible at lower prices.',
    preview: {
      type: 'live',
      title: 'Rescue IT live preview',
    },
    highlights: [
      'Real-time listing and filtering of food surplus inventory',
      'Interactive donor & charity connection workflow',
      'Full-stack build: frontend plus a Node.js backend',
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
      'A wedding planning platform that helps couples organize every detail of their big day in one seamless place, from vendors to schedules and budget tracking.',
    preview: {
      type: 'live',
      title: 'Karma Wedding Planner live preview',
    },
    highlights: [
      'Vendor catalog and event timeline scheduling',
      'Modern interactive UI with fluid transitions',
      'Mobile-first architecture tailored for fast loading',
    ],
    tech: ['Angular', 'TypeScript', 'CSS3 / SCSS', 'Bootstrap', 'Responsive'],
    liveUrl: 'https://wedding-planner-iota-ivory.vercel.app/',
    sourceUrl: 'https://github.com/MostafaMo17/Wedding_Planner',
    addressBar: 'wedding-planner-iota-ivory.vercel.app',
  },
  {
    title: 'Fosha | فُسحة Pottery Space',
    category: 'Creative Arts & Workshop',
    badge: 'Freelance · Rated 5/5',
    description:
      'A calm, experiential pottery workshop and booking platform in Dokki, Cairo — allowing visitors to explore schedules, discover handcrafted pottery arts, and book hands-on workshops.',
    preview: {
      type: 'live',
      title: 'Fosha Pottery Space live preview',
    },
    highlights: [
      'Interactive workshop schedule & seat booking details',
      'Fluid Arabic RTL typography and responsive aesthetic',
      'Mobile-first architecture with swift load performance on Vercel',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'RTL Layout', 'Vercel'],
    liveUrl: 'https://fosha-six.vercel.app/',
    sourceUrl: 'https://github.com/MostafaMo17/Fosha',
    addressBar: 'fosha-six.vercel.app',
  },
  {
    title: 'MediCare — Clinic Management System',
    category: 'Healthcare',
    badge: 'Team of Six',
    description:
      'A full-stack booking app with admin, doctor and patient dashboards and role-based access.',
    preview: {
      type: 'image',
      src: 'images/medicare-overview.png',
      alt: 'MediCare appointment workflow from doctor search to prescription, API architecture and project roadmap',
      width: 1920,
      height: 1080,
      caption: 'Project Overview',
      linkLabel: 'Open the full-size MediCare overview in a new tab',
      fit: 'contain',
      position: 'center',
      background: '#f3f4f9',
    },
    highlights: [
      'Appointment booking and scheduling',
      'REST API consumed by the MVC front end',
      'Server-side validation and role-based access',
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
    sourceUrl: 'https://github.com/MostafaMo17/Project_Flutter',
    addressBar: 'github.com/MostafaMo17/Project_Flutter',
  },
];
