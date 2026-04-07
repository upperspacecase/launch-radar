import { CalendarDay, CalendarAction, ProductProfile, Community } from "./types";

function actionId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function getTopChannels(communities: Community[]): string[] {
  return communities.slice(0, 5).map((c) => c.name);
}

export function generateCalendar(product: ProductProfile, communities: Community[]): CalendarDay[] {
  const channels = getTopChannels(communities);
  const days: CalendarDay[] = [];

  // Phase 1: Research & Preparation (Days 1-5)
  days.push({
    day: 1,
    phase: "Research",
    actions: [
      { id: actionId(), description: `Join and lurk in ${channels[0] || "top community"} -- read top posts, understand the culture`, channel: channels[0] || "Primary community", type: "research", completed: false },
      { id: actionId(), description: "Create accounts on all target platforms if you have not already", channel: "All platforms", type: "research", completed: false },
      { id: actionId(), description: "Set up a simple analytics tool (Plausible, Umami, or PostHog) on your landing page", channel: "Your site", type: "research", completed: false },
    ],
  });
  days.push({
    day: 2,
    phase: "Research",
    actions: [
      { id: actionId(), description: `Study the top 10 posts in ${channels[1] || "second community"} -- note what gets upvoted`, channel: channels[1] || "Secondary community", type: "research", completed: false },
      { id: actionId(), description: "Comment helpfully on 3 posts related to your problem space", channel: channels[0] || "Primary community", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 3,
    phase: "Research",
    actions: [
      { id: actionId(), description: "Write your product story -- why you built this, what problem it solves, who it is for", channel: "Internal prep", type: "research", completed: false },
      { id: actionId(), description: "Comment helpfully on 3 more posts -- build karma and reputation", channel: channels[1] || "Secondary community", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 4,
    phase: "Research",
    actions: [
      { id: actionId(), description: "Prepare all post templates -- customize each one for the specific community", channel: "Internal prep", type: "research", completed: false },
      { id: actionId(), description: "Continue engaging in communities -- answer questions, provide value", channel: channels[0] || "Primary community", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 5,
    phase: "Research",
    actions: [
      { id: actionId(), description: "Finalize your Product Hunt listing -- gallery images, tagline, description, maker comment", channel: "Product Hunt", type: "research", completed: false },
      { id: actionId(), description: "Submit to 2 directories (BetaList, AlternativeTo, or similar)", channel: "Directories", type: "post", completed: false },
    ],
  });

  // Phase 2: Soft Launch (Days 6-10)
  days.push({
    day: 6,
    phase: "Soft Launch",
    actions: [
      { id: actionId(), description: `Post your first value-driven post in ${channels[0] || "primary community"}`, channel: channels[0] || "Primary community", type: "post", completed: false },
      { id: actionId(), description: "Respond to every single comment within 1 hour", channel: channels[0] || "Primary community", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 7,
    phase: "Soft Launch",
    actions: [
      { id: actionId(), description: "Write a technical blog post on Dev.to about how you built the product", channel: "Dev.to", type: "post", completed: false },
      { id: actionId(), description: "Follow up on yesterday's post -- respond to new comments", channel: channels[0] || "Primary community", type: "follow-up", completed: false },
    ],
  });
  days.push({
    day: 8,
    phase: "Soft Launch",
    actions: [
      { id: actionId(), description: `Share in ${channels[2] || "another community"} with a different angle`, channel: channels[2] || "Tertiary community", type: "post", completed: false },
      { id: actionId(), description: "Engage with 5 posts in communities where you want to post next", channel: "Multiple", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 9,
    phase: "Soft Launch",
    actions: [
      { id: actionId(), description: "Share on Indie Hackers with your founder story and early metrics", channel: "Indie Hackers", type: "post", completed: false },
      { id: actionId(), description: "Respond to all previous post comments and DMs", channel: "All platforms", type: "follow-up", completed: false },
    ],
  });
  days.push({
    day: 10,
    phase: "Soft Launch",
    actions: [
      { id: actionId(), description: "Review analytics -- which community drove the most traffic and signups?", channel: "Analytics", type: "analyze", completed: false },
      { id: actionId(), description: "Submit to 2 more niche directories relevant to your category", channel: "Directories", type: "post", completed: false },
    ],
  });

  // Phase 3: Main Launch (Days 11-17)
  days.push({
    day: 11,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Launch on Product Hunt -- coordinate timing (12:01am PST Tuesday-Thursday)", channel: "Product Hunt", type: "post", completed: false },
      { id: actionId(), description: "Post maker comment immediately after launch", channel: "Product Hunt", type: "engage", completed: false },
      { id: actionId(), description: "Share launch link with supporters -- ask for genuine feedback, not just upvotes", channel: "Personal network", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 12,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Respond to every Product Hunt comment", channel: "Product Hunt", type: "engage", completed: false },
      { id: actionId(), description: "Post Show HN with technical angle on Hacker News", channel: "Hacker News", type: "post", completed: false },
    ],
  });
  days.push({
    day: 13,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Continue engaging on HN -- respond to all comments thoughtfully", channel: "Hacker News", type: "engage", completed: false },
      { id: actionId(), description: `Post launch announcement in ${channels[3] || "next community"}`, channel: channels[3] || "Additional community", type: "post", completed: false },
    ],
  });
  days.push({
    day: 14,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Write a launch retrospective post for Indie Hackers or your blog", channel: "Indie Hackers / Blog", type: "post", completed: false },
      { id: actionId(), description: "Follow up on all active threads from the past week", channel: "All platforms", type: "follow-up", completed: false },
    ],
  });
  days.push({
    day: 15,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: `Post in ${channels[4] || "fifth community"} with a unique angle for that audience`, channel: channels[4] || "Fifth community", type: "post", completed: false },
      { id: actionId(), description: "Compile feedback received so far -- identify top 3 feature requests", channel: "Internal", type: "analyze", completed: false },
    ],
  });
  days.push({
    day: 16,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Engage in 5 relevant threads across communities -- be helpful, not promotional", channel: "Multiple", type: "engage", completed: false },
      { id: actionId(), description: "Send personal thank-you messages to early supporters and reviewers", channel: "Personal", type: "follow-up", completed: false },
    ],
  });
  days.push({
    day: 17,
    phase: "Main Launch",
    actions: [
      { id: actionId(), description: "Full analytics review -- traffic sources, conversion rates, top communities", channel: "Analytics", type: "analyze", completed: false },
      { id: actionId(), description: "Adjust strategy based on data -- double down on what is working", channel: "Internal", type: "research", completed: false },
    ],
  });

  // Phase 4: Sustained Growth (Days 18-25)
  for (let day = 18; day <= 25; day++) {
    const phase = "Sustained Growth";
    const actions: CalendarAction[] = [];

    if (day === 18) {
      actions.push({ id: actionId(), description: "Write a detailed how-to guide related to your problem space", channel: "Dev.to / Blog", type: "post", completed: false });
      actions.push({ id: actionId(), description: "Share the guide in relevant communities as a helpful resource", channel: "Multiple", type: "engage", completed: false });
    } else if (day === 19) {
      actions.push({ id: actionId(), description: "Ask HN or relevant subreddit about a genuine question in your space", channel: "Hacker News / Reddit", type: "post", completed: false });
      actions.push({ id: actionId(), description: "Engage with commenters -- build relationships, not just traffic", channel: "Multiple", type: "engage", completed: false });
    } else if (day === 20) {
      actions.push({ id: actionId(), description: "Reach out to 3 micro-influencers or bloggers in your space for feedback", channel: "Email / Twitter", type: "engage", completed: false });
      actions.push({ id: actionId(), description: "Follow up on all active threads", channel: "All platforms", type: "follow-up", completed: false });
    } else if (day === 21) {
      actions.push({ id: actionId(), description: "Weekly analytics review -- compare week 2 vs week 1", channel: "Analytics", type: "analyze", completed: false });
      actions.push({ id: actionId(), description: "Ship a small feature based on community feedback -- announce it", channel: `${channels[0] || "Primary community"}`, type: "post", completed: false });
    } else if (day === 22) {
      actions.push({ id: actionId(), description: "Write a lessons-learned post about your launch experience", channel: "Indie Hackers / Blog", type: "post", completed: false });
      actions.push({ id: actionId(), description: "Engage in 3 relevant discussions", channel: "Multiple", type: "engage", completed: false });
    } else if (day === 23) {
      actions.push({ id: actionId(), description: "Cross-post your best-performing content to a new platform", channel: "New platform", type: "post", completed: false });
      actions.push({ id: actionId(), description: "Respond to any pending comments or messages", channel: "All platforms", type: "follow-up", completed: false });
    } else if (day === 24) {
      actions.push({ id: actionId(), description: "Submit to 2 more directories you have not tried yet", channel: "Directories", type: "post", completed: false });
      actions.push({ id: actionId(), description: "Help 3 other makers in communities -- genuine karma building", channel: "Multiple", type: "engage", completed: false });
    } else {
      actions.push({ id: actionId(), description: "Engage in 5 threads with genuine, helpful responses", channel: "Multiple", type: "engage", completed: false });
      actions.push({ id: actionId(), description: "Plan next week's content and outreach strategy", channel: "Internal", type: "research", completed: false });
    }

    days.push({ day, phase, actions });
  }

  // Phase 5: Review & Iterate (Days 26-30)
  days.push({
    day: 26,
    phase: "Review & Iterate",
    actions: [
      { id: actionId(), description: "Full month analytics deep-dive -- what worked, what did not", channel: "Analytics", type: "analyze", completed: false },
      { id: actionId(), description: "Document your top 3 performing communities and post types", channel: "Internal", type: "research", completed: false },
    ],
  });
  days.push({
    day: 27,
    phase: "Review & Iterate",
    actions: [
      { id: actionId(), description: "Write a month-1 retrospective for your best community", channel: channels[0] || "Primary community", type: "post", completed: false },
      { id: actionId(), description: "Update your product based on the most common feedback theme", channel: "Product", type: "research", completed: false },
    ],
  });
  days.push({
    day: 28,
    phase: "Review & Iterate",
    actions: [
      { id: actionId(), description: "Set up a repeatable content calendar for month 2", channel: "Internal", type: "research", completed: false },
      { id: actionId(), description: "Engage with your most active supporters -- they are your evangelists", channel: "Multiple", type: "engage", completed: false },
    ],
  });
  days.push({
    day: 29,
    phase: "Review & Iterate",
    actions: [
      { id: actionId(), description: "Create a system for ongoing community engagement (30 min/day)", channel: "All platforms", type: "research", completed: false },
      { id: actionId(), description: "Identify 3 new communities to target in month 2", channel: "Research", type: "research", completed: false },
    ],
  });
  days.push({
    day: 30,
    phase: "Review & Iterate",
    actions: [
      { id: actionId(), description: "Final review -- compile all metrics into a launch report", channel: "Internal", type: "analyze", completed: false },
      { id: actionId(), description: "Celebrate what you shipped and plan the next 30 days", channel: "Personal", type: "research", completed: false },
    ],
  });

  return days;
}
