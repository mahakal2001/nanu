import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Bhim Charan Bhakta.',
  tagline: 'Project Coordinator at Leadstocompany',
  description:
    "I'm a Project Coordinator at Leadstocompany, where I oversee the complete project lifecycle — from client communication and planning to team coordination and product delivery. I ensure quality, timelines, and communication are all aligned for smooth execution.",
  specialText: 'www.leadstocompany.com',
  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};
