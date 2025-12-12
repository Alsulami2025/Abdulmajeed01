export interface UserRegistration {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  reason: string;
  pricingTier: '30' | '60' | '90';
}

export interface NavItem {
  label: string;
  href: string;
}

export enum SectionId {
  HERO = 'hero',
  PAIN_POINTS = 'pain-points',
  VALUE_PROP = 'value-prop',
  INTELLIGENCE = 'intelligence',
  ACTIVITIES = 'activities',
  AI = 'ai',
  USE_CASES = 'use-cases',
  TESTIMONIALS = 'testimonials',
}