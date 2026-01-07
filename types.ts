export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  audience: 'social_worker' | 'small_business' | 'community' | 'all';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum UserType {
  SOCIAL_WORKER = 'Social Worker',
  SMALL_BUSINESS = 'Small Business',
  COMMUNITY = 'Community Member',
  UNSPECIFIED = 'Unspecified'
}