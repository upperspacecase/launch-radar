import { Community, CommunityPlatform, ProductCategory } from "./types";

interface CommunityData {
  name: string;
  platform: CommunityPlatform;
  url: string;
  subscribers: string;
  description: string;
  rules: string[];
  bestPostType: string;
  bestTimeToPost: string;
  categories: ProductCategory[];
}

const COMMUNITY_DATABASE: CommunityData[] = [
  // Reddit communities
  {
    name: "r/SideProject",
    platform: "reddit",
    url: "https://reddit.com/r/SideProject",
    subscribers: "180k+",
    description: "Community for sharing side projects. Very receptive to indie launches.",
    rules: ["Share what you built with context", "Include what you learned", "No pure ads"],
    bestPostType: "Show and Tell with lessons learned",
    bestTimeToPost: "Tuesday-Thursday, 9-11am EST",
    categories: ["developer-tools", "saas", "mobile-app", "ai-ml", "productivity", "design", "marketing", "fintech", "health", "education", "ecommerce", "gaming", "social", "other"],
  },
  {
    name: "r/startups",
    platform: "reddit",
    url: "https://reddit.com/r/startups",
    subscribers: "1.2M+",
    description: "Startup discussion. Weekly share thread for self-promotion.",
    rules: ["Self-promotion only in weekly thread", "Add value first", "No direct links to products"],
    bestPostType: "Story-driven post about the problem you solved",
    bestTimeToPost: "Monday-Wednesday, 10am-12pm EST",
    categories: ["saas", "ai-ml", "fintech", "ecommerce", "health", "education", "social"],
  },
  {
    name: "r/IndieBiz",
    platform: "reddit",
    url: "https://reddit.com/r/indiebiz",
    subscribers: "50k+",
    description: "For bootstrapped indie business founders sharing their journey.",
    rules: ["Be authentic", "Share revenue numbers if comfortable", "Help others"],
    bestPostType: "Building in public updates",
    bestTimeToPost: "Weekdays, 8-10am EST",
    categories: ["saas", "productivity", "marketing", "ecommerce", "other"],
  },
  {
    name: "r/webdev",
    platform: "reddit",
    url: "https://reddit.com/r/webdev",
    subscribers: "2.1M+",
    description: "Web development community. Showoff Saturday for projects.",
    rules: ["Project showcases on Showoff Saturday only", "Include tech stack details", "Be helpful"],
    bestPostType: "Technical deep-dive with screenshots",
    bestTimeToPost: "Saturday, 9am-1pm EST",
    categories: ["developer-tools", "saas", "design", "productivity"],
  },
  {
    name: "r/selfhosted",
    platform: "reddit",
    url: "https://reddit.com/r/selfhosted",
    subscribers: "350k+",
    description: "Community for self-hosted applications and services.",
    rules: ["Must be self-hostable", "Include setup instructions", "Open source preferred"],
    bestPostType: "Announcement with Docker setup guide",
    bestTimeToPost: "Tuesday-Thursday, 10am EST",
    categories: ["developer-tools", "saas", "productivity"],
  },
  {
    name: "r/artificial",
    platform: "reddit",
    url: "https://reddit.com/r/artificial",
    subscribers: "600k+",
    description: "AI discussion community focused on real-world applications.",
    rules: ["Substantive posts only", "No clickbait", "Explain technical details"],
    bestPostType: "How we built X with AI - technical walkthrough",
    bestTimeToPost: "Monday-Wednesday, 11am EST",
    categories: ["ai-ml", "developer-tools"],
  },
  {
    name: "r/EntrepreneurRideAlong",
    platform: "reddit",
    url: "https://reddit.com/r/EntrepreneurRideAlong",
    subscribers: "150k+",
    description: "Follow along as entrepreneurs build businesses from scratch.",
    rules: ["Document your journey", "Share real numbers", "Help the community"],
    bestPostType: "Build-in-public journey post with metrics",
    bestTimeToPost: "Monday, 9-11am EST",
    categories: ["saas", "ecommerce", "marketing", "other"],
  },
  {
    name: "r/InternetIsBeautiful",
    platform: "reddit",
    url: "https://reddit.com/r/InternetIsBeautiful",
    subscribers: "17M+",
    description: "Showcasing interesting websites. Massive reach if accepted.",
    rules: ["Must be a unique, interesting website", "No apps or commercial products", "Free to use"],
    bestPostType: "Direct link with concise, intriguing title",
    bestTimeToPost: "Tuesday-Thursday, 8-10am EST",
    categories: ["developer-tools", "design", "productivity", "education", "other"],
  },
  {
    name: "r/Entrepreneur",
    platform: "reddit",
    url: "https://reddit.com/r/Entrepreneur",
    subscribers: "3.5M+",
    description: "Large entrepreneur community. Strict anti-promotion rules.",
    rules: ["No self-promotion in posts", "Value-driven content only", "Promote in weekly thread"],
    bestPostType: "Lessons learned post (no product links)",
    bestTimeToPost: "Tuesday-Thursday, 10am-12pm EST",
    categories: ["saas", "fintech", "ecommerce", "marketing", "other"],
  },
  {
    name: "r/ProductManagement",
    platform: "reddit",
    url: "https://reddit.com/r/ProductManagement",
    subscribers: "120k+",
    description: "Product managers discussing tools and methodologies.",
    rules: ["Relevant to PM work", "No job postings", "Quality over quantity"],
    bestPostType: "How this tool solves a PM pain point",
    bestTimeToPost: "Wednesday-Friday, 10am EST",
    categories: ["productivity", "saas", "design", "developer-tools"],
  },
  {
    name: "r/design",
    platform: "reddit",
    url: "https://reddit.com/r/design",
    subscribers: "800k+",
    description: "Design community covering all design disciplines.",
    rules: ["High quality content", "Credit original creators", "Constructive feedback"],
    bestPostType: "Design process showcase with before/after",
    bestTimeToPost: "Monday-Wednesday, 10am EST",
    categories: ["design", "productivity"],
  },
  {
    name: "r/gamedev",
    platform: "reddit",
    url: "https://reddit.com/r/gamedev",
    subscribers: "1.5M+",
    description: "Game development community. Screenshot Saturday is key.",
    rules: ["Screenshot Saturday for showing games", "No low-effort posts", "Include dev context"],
    bestPostType: "Screenshot Saturday with dev story",
    bestTimeToPost: "Saturday, 9am-12pm EST",
    categories: ["gaming", "developer-tools"],
  },
  {
    name: "r/apps",
    platform: "reddit",
    url: "https://reddit.com/r/apps",
    subscribers: "45k+",
    description: "Community for sharing and discussing apps.",
    rules: ["Describe the app clearly", "Include screenshots", "State if paid/free"],
    bestPostType: "App showcase with problem-solution framing",
    bestTimeToPost: "Tuesday-Thursday, 10am EST",
    categories: ["mobile-app", "productivity", "health", "social"],
  },
  {
    name: "r/fintech",
    platform: "reddit",
    url: "https://reddit.com/r/fintech",
    subscribers: "80k+",
    description: "Fintech industry discussions and product launches.",
    rules: ["Industry relevant", "No spam", "Substantive discussion"],
    bestPostType: "Industry trend post mentioning your solution",
    bestTimeToPost: "Monday-Wednesday, 9-11am EST",
    categories: ["fintech"],
  },
  // Hacker News
  {
    name: "Hacker News",
    platform: "hackernews",
    url: "https://news.ycombinator.com",
    subscribers: "10M+ monthly readers",
    description: "Tech community. Show HN posts for launches. High-quality, skeptical audience.",
    rules: ["Show HN: for your own projects", "Be technical and honest", "Respond to every comment", "No marketing speak"],
    bestPostType: "Show HN: [Product] - concise technical description",
    bestTimeToPost: "Tuesday-Thursday, 8-10am EST",
    categories: ["developer-tools", "saas", "ai-ml", "productivity", "fintech", "education"],
  },
  {
    name: "Hacker News - Ask HN",
    platform: "hackernews",
    url: "https://news.ycombinator.com",
    subscribers: "10M+ monthly readers",
    description: "Ask the community for feedback on problems you are solving.",
    rules: ["Frame as genuine question", "Be open to feedback", "Share context"],
    bestPostType: "Ask HN: How do you handle [problem your product solves]?",
    bestTimeToPost: "Monday-Wednesday, 9am EST",
    categories: ["developer-tools", "saas", "ai-ml", "productivity", "fintech", "education", "other"],
  },
  // Product Hunt
  {
    name: "Product Hunt",
    platform: "producthunt",
    url: "https://www.producthunt.com",
    subscribers: "4M+ monthly visitors",
    description: "The primary launch platform for tech products. Requires a hunter or self-launch.",
    rules: ["One launch per product", "Prepare maker comment", "Respond to all comments", "Have 5+ upvotes ready day one"],
    bestPostType: "Product launch with tagline, gallery, and maker story",
    bestTimeToPost: "Tuesday-Thursday, 12:01am PST",
    categories: ["developer-tools", "saas", "mobile-app", "ai-ml", "productivity", "design", "marketing", "fintech", "health", "education", "ecommerce", "gaming", "social", "other"],
  },
  // Indie Hackers
  {
    name: "Indie Hackers",
    platform: "indiehackers",
    url: "https://www.indiehackers.com",
    subscribers: "500k+ monthly",
    description: "Community of bootstrapped founders. Very supportive of indie launches.",
    rules: ["Be transparent about revenue", "Share your journey", "Help others", "No pure ads"],
    bestPostType: "Launch post with backstory, metrics, and lessons",
    bestTimeToPost: "Tuesday-Thursday, 9-11am EST",
    categories: ["developer-tools", "saas", "mobile-app", "ai-ml", "productivity", "design", "marketing", "fintech", "health", "education", "ecommerce", "other"],
  },
  // Dev.to
  {
    name: "Dev.to",
    platform: "devto",
    url: "https://dev.to",
    subscribers: "1M+ members",
    description: "Developer blogging platform. Great for technical content marketing.",
    rules: ["Write genuine technical content", "Include code examples", "Tag appropriately"],
    bestPostType: "Technical tutorial showing how you built the product",
    bestTimeToPost: "Monday-Wednesday, 7-9am EST",
    categories: ["developer-tools", "saas", "ai-ml", "productivity", "design", "education"],
  },
  // Directories
  {
    name: "BetaList",
    platform: "directory",
    url: "https://betalist.com",
    subscribers: "300k+ subscribers",
    description: "Directory for early-stage startups. Good for getting beta users.",
    rules: ["Must be in beta or pre-launch", "Include landing page", "Clear value proposition"],
    bestPostType: "Startup listing with screenshots and beta access",
    bestTimeToPost: "Submit anytime, published on schedule",
    categories: ["developer-tools", "saas", "mobile-app", "ai-ml", "productivity", "design", "marketing", "fintech", "health", "education", "ecommerce", "social", "other"],
  },
  {
    name: "AlternativeTo",
    platform: "directory",
    url: "https://alternativeto.net",
    subscribers: "5M+ monthly visitors",
    description: "Software alternatives directory. List your product as alternative to known tools.",
    rules: ["Accurate feature comparison", "Honest positioning", "Include screenshots"],
    bestPostType: "Product listing as alternative to [competitor]",
    bestTimeToPost: "Submit anytime",
    categories: ["developer-tools", "saas", "mobile-app", "productivity", "design", "marketing", "other"],
  },
  {
    name: "There's An AI For That",
    platform: "directory",
    url: "https://theresanaiforthat.com",
    subscribers: "3M+ monthly visitors",
    description: "AI product directory. Essential listing for any AI-powered tool.",
    rules: ["Must use AI", "Clear description of AI capabilities", "Include pricing"],
    bestPostType: "AI tool listing with use cases",
    bestTimeToPost: "Submit anytime",
    categories: ["ai-ml"],
  },
  {
    name: "Uneed",
    platform: "directory",
    url: "https://uneed.best",
    subscribers: "100k+ monthly visitors",
    description: "Curated directory of the best tools for startups and developers.",
    rules: ["High-quality products only", "Include clear description", "Functional product required"],
    bestPostType: "Tool listing with use case and screenshots",
    bestTimeToPost: "Submit anytime",
    categories: ["developer-tools", "saas", "productivity", "design", "marketing", "ai-ml"],
  },
  {
    name: "MicroLaunch",
    platform: "directory",
    url: "https://microlaunch.net",
    subscribers: "50k+ monthly visitors",
    description: "Daily product launches for micro-SaaS and indie products.",
    rules: ["Working product required", "Include demo or screenshots", "Respond to comments"],
    bestPostType: "Product launch with maker story",
    bestTimeToPost: "Submit anytime",
    categories: ["developer-tools", "saas", "mobile-app", "ai-ml", "productivity", "marketing", "other"],
  },
  // Discord communities
  {
    name: "Buildspace Discord",
    platform: "discord",
    url: "https://discord.gg/buildspace",
    subscribers: "200k+ members",
    description: "Builder community for developers shipping products.",
    rules: ["Share what you are building", "Give feedback to others", "No pure self-promotion"],
    bestPostType: "Build update in #ship channel",
    bestTimeToPost: "Weekdays, evening hours EST",
    categories: ["developer-tools", "saas", "ai-ml", "mobile-app", "other"],
  },
];

export function findCommunities(category: ProductCategory, description: string): Community[] {
  const descLower = description.toLowerCase();

  const matched = COMMUNITY_DATABASE.filter((c) => c.categories.includes(category));

  const scored = matched.map((c) => {
    let score = 50;

    // Category match is baseline
    if (c.categories.indexOf(category) === 0) score += 20;

    // Keyword matching from description
    const keywords = descLower.split(/\s+/);
    const communityText = `${c.name} ${c.description}`.toLowerCase();
    const matchCount = keywords.filter((k) => k.length > 3 && communityText.includes(k)).length;
    score += Math.min(matchCount * 5, 25);

    // Platform diversity bonus
    if (c.platform === "hackernews") score += 10;
    if (c.platform === "producthunt") score += 10;
    if (c.platform === "directory") score += 5;

    return {
      id: c.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name: c.name,
      platform: c.platform,
      url: c.url,
      subscribers: c.subscribers,
      relevanceScore: Math.min(score, 100),
      description: c.description,
      rules: c.rules,
      bestPostType: c.bestPostType,
      bestTimeToPost: c.bestTimeToPost,
    } as Community;
  });

  return scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
}
