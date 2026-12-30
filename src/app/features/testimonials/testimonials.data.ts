import { Testimonial } from './testimonial.model';

export const FEATURED_TESTIMONIALS: readonly Testimonial[] = [
  {
    name: 'Ahmed H.',
    initials: 'AH',
    avatarTone: 'blue',
    role: 'IEEE Hackathon Teammate',
    quote:
      'Mustafa demonstrated remarkable speed and focus during our 4-day IEEE Hackathon. He spearheaded the Angular frontend architecture and turned our concepts into a crisp, responsive product under intense deadline pressure.',
    rating: 5,
    tag: 'IEEE Hackathon',
    tagTone: 'blue',
  },
  {
    name: 'Omar S.',
    initials: 'OS',
    avatarTone: 'purple',
    role: 'Project Collaborator (Rescue IT)',
    quote:
      'Partnering with Mustafa for 4 months on the Rescue IT project was a great experience. His commitment to reusable components, clean TypeScript, and reactive UI patterns kept the entire codebase robust and easy to scale.',
    rating: 5,
    tag: 'Rescue IT Project',
    tagTone: 'purple',
  },
  {
    name: 'Kareem M.',
    initials: 'KM',
    avatarTone: 'cyan',
    role: 'Senior Developer & Peer',
    quote:
      'Mustafa has a natural eye for modern UI aesthetics and clean code organization. His continuous drive to master both Angular and .NET backend APIs shows genuine ambition and solid engineering habits.',
    rating: 5,
    tag: 'Architecture Peer',
    tagTone: 'cyan',
  },
];
