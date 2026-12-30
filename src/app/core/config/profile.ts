import { IconName } from '@shared/ui/icon/icons';

const EMAIL = 'mo77mohamed66@gmail.com';
const WHATSAPP_URL = 'https://wa.me/201126487474';

/** Personal details used in more than one place. Change them here only. */
export const PROFILE = {
  fullName: 'Mustafa Mohamed Abdallah',
  photo: 'images/profile_mostafa.jpg',
  photoAlt: 'Mustafa Mohamed Abdallah — Full-Stack Web Developer',
  phone: '+20 112 648 7474',
  cvUrl: 'images/Mustafa_Mohamed_CV.pdf',
} as const;

export function whatsappLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export interface SocialLink {
  readonly label: string;
  readonly icon: IconName;
  readonly url: string;
  readonly title?: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/MostafaMo17' },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    url: 'https://www.linkedin.com/in/mustafa-mohamed-full-stack',
  },
  { label: 'Email', icon: 'mail', url: `mailto:${EMAIL}`, title: EMAIL },
  {
    label: 'WhatsApp',
    icon: 'whatsapp',
    url: whatsappLink('Hi Mustafa, I saw your portfolio!'),
    title: PROFILE.phone,
  },
  { label: 'Download CV', icon: 'download', url: PROFILE.cvUrl },
];
