import { Recommendation, Testimonial } from './testimonial.model';

const AVATAR_TONES = ['blue', 'purple', 'cyan', 'emerald'] as const;

export function toTestimonial(recommendation: Recommendation, isNew = false): Testimonial {
  const { name, role, relationship, rating, feedback } = recommendation;
  return {
    name,
    role,
    quote: feedback,
    initials: initialsOf(name),
    avatarTone: AVATAR_TONES[name.length % AVATAR_TONES.length],
    rating: Math.min(5, Math.max(1, parseInt(rating, 10) || 5)),
    tag: relationship,
    tagTone: tagToneOf(relationship),
    isNew,
  };
}

function initialsOf(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  return (
    words
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase() || 'CP'
  );
}

function tagToneOf(relationship: string): Testimonial['tagTone'] {
  if (relationship.includes('Client')) return 'green';
  if (relationship.includes('Hackathon')) return 'blue';
  if (relationship.includes('Lead') || relationship.includes('Manager')) return 'purple';
  return 'cyan';
}
