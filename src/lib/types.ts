export interface ProductProfile {
  id: string;
  name: string;
  description: string;
  targetAudience: string;
  category: ProductCategory;
  createdAt: string;
}

export type ProductCategory =
  | "developer-tools"
  | "saas"
  | "mobile-app"
  | "ai-ml"
  | "productivity"
  | "design"
  | "marketing"
  | "fintech"
  | "health"
  | "education"
  | "ecommerce"
  | "gaming"
  | "social"
  | "other";

export interface Community {
  id: string;
  name: string;
  platform: CommunityPlatform;
  url: string;
  subscribers: string;
  relevanceScore: number;
  description: string;
  rules: string[];
  bestPostType: string;
  bestTimeToPost: string;
}

export type CommunityPlatform =
  | "reddit"
  | "hackernews"
  | "producthunt"
  | "indiehackers"
  | "devto"
  | "forum"
  | "directory"
  | "discord";

export interface PostTemplate {
  id: string;
  communityId: string;
  communityName: string;
  platform: CommunityPlatform;
  title: string;
  body: string;
  tone: string;
  postType: string;
  status: "draft" | "ready" | "posted";
}

export interface CalendarDay {
  day: number;
  phase: string;
  actions: CalendarAction[];
}

export interface CalendarAction {
  id: string;
  description: string;
  channel: string;
  type: "post" | "engage" | "research" | "follow-up" | "analyze";
  completed: boolean;
}

export interface OutreachItem {
  id: string;
  communityName: string;
  platform: CommunityPlatform;
  status: OutreachStatus;
  postUrl: string;
  postedAt: string;
  responses: number;
  signups: number;
  notes: string;
}

export type OutreachStatus =
  | "planned"
  | "drafted"
  | "posted"
  | "engaged"
  | "completed";

export interface AppState {
  product: ProductProfile | null;
  communities: Community[];
  templates: PostTemplate[];
  calendar: CalendarDay[];
  outreach: OutreachItem[];
  currentStep: number;
}
