import { IconName } from '@shared/ui/icon/icons';

export interface NavItem {
  /** The id of the section this item scrolls to. */
  readonly id: string;
  readonly label: string;
  readonly icon: IconName;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'hero', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'services', label: 'Expertise', icon: 'monitor' },
  { id: 'experience', label: 'Experience', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'skills', label: 'Skills', icon: 'bolt' },
  { id: 'certifications', label: 'Certificates', icon: 'award' },
  { id: 'testimonials', label: 'Feedback', icon: 'message' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
];
