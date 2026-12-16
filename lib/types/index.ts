/** Image position/crop control for card images */
export interface ImagePosition {
  x: number;
  y: number;
  zoom: number;
}

/** Social links for a confirmed team member */
export interface SocialLinks {
  linkedin?: string;
  github?: string;
  instagram?: string;
}

/** A confirmed team member */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imagePosition?: ImagePosition;
  imageTransform?: {
    x?: number;
    y?: number;
    scale?: number;
  };
  socials: SocialLinks;
  quote?: string;
  cardBgImage?: string;
}

/** A technical team */
export interface Team {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  displayWord?: string;
  color: string;
  leader?: TeamMember;
  members: TeamMember[];
}

/** Event listing */
export interface ClubEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  description: string;
  longDescription?: string;
  image: string;
  imagePosition?: ImagePosition;
  images?: string[];
  tags: string[];
  location: string;
  registrationLink?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

/** Blog post */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  tags: string[];
  coverImage: string;
  coverImagePosition?: ImagePosition;
  readTime: number;
  featured?: boolean;
}

/** Navigation link */
export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

/** Official Codeware social account */
export interface SocialPlatform {
  name: 'LinkedIn' | 'GitHub' | 'Instagram';
  url: string;
  icon: 'linkedin' | 'github' | 'instagram';
}

/** Bento grid feature item */
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  size: 'small' | 'medium' | 'large';
  color: string;
}
