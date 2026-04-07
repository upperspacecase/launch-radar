import { Community, PostTemplate, ProductProfile } from "./types";

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function generateRedditTemplate(product: ProductProfile, community: Community): PostTemplate {
  const isShowcase = community.name.includes("SideProject") || community.name.includes("apps");
  const isEntrepreneur = community.name.includes("Entrepreneur") || community.name.includes("startup") || community.name.includes("Indie");

  let title: string;
  let body: string;
  let postType: string;

  if (isShowcase) {
    title = `I built ${product.name} to solve ${getCoreProblem(product)}`;
    postType = "Show and Tell";
    body = `Hey everyone,

After months of talking to ${product.targetAudience}, I kept hearing the same frustration: ${getCoreProblem(product)}.

So I built ${product.name} -- ${product.description}

Here is what it does:
- [Key feature 1 - focus on the outcome, not the feature]
- [Key feature 2 - what changes for the user]
- [Key feature 3 - the "aha" moment]

What I learned building this:
- [Insight about the problem space]
- [Technical decision that was surprisingly important]
- [What users told me that changed my approach]

I would genuinely love feedback from this community. What am I missing? What would make this more useful for you?

[Link to product - only if community rules allow]`;
  } else if (isEntrepreneur) {
    title = `From idea to launch: How I built a tool for ${product.targetAudience}`;
    postType = "Journey / Build-in-Public";
    body = `I have been working on ${product.name} for the past [timeframe], and wanted to share some honest takeaways.

The problem: ${getCoreProblem(product)}

Who it is for: ${product.targetAudience}

What ${product.name} does: ${product.description}

Key metrics so far:
- Users: [number]
- Revenue: [number or $0 if pre-revenue]
- Biggest channel: [where users came from]

What worked:
- [Strategy that actually moved the needle]
- [Unexpected source of users/feedback]

What did not work:
- [Thing you thought would work but failed]
- [Lesson from a mistake]

Happy to answer any questions about the process. What would you do differently?`;
  } else {
    title = `${product.name}: ${product.description.slice(0, 80)}`;
    postType = "Value-First Discussion";
    body = `I have been thinking a lot about ${getCoreProblem(product)} and how it affects ${product.targetAudience}.

After researching the space, I noticed that existing solutions [gap in the market].

I ended up building ${product.name} to address this: ${product.description}

Curious if others here have run into this problem. How are you currently handling it?

Would love to hear what features would actually matter to you in a tool like this.`;
  }

  return {
    id: generateId(),
    communityId: community.id,
    communityName: community.name,
    platform: community.platform,
    title,
    body,
    tone: "Authentic and helpful",
    postType,
    status: "draft",
  };
}

function generateHNTemplate(product: ProductProfile, community: Community): PostTemplate {
  const isShowHN = community.name === "Hacker News";

  if (isShowHN) {
    return {
      id: generateId(),
      communityId: community.id,
      communityName: community.name,
      platform: "hackernews",
      title: `Show HN: ${product.name} -- ${product.description.slice(0, 60)}`,
      body: `Hi HN,

I built ${product.name} because ${getCoreProblem(product)}.

${product.description}

Tech stack: [List your actual tech stack - HN appreciates technical details]

How it works:
1. [Step 1 - keep it concrete]
2. [Step 2 - mention interesting technical decisions]
3. [Step 3 - the result]

What makes this different from [existing solution]: [honest, specific differentiator]

It is free to try at [URL]. Source code at [GitHub URL if open source].

I am the solo developer and would appreciate any feedback, especially on [specific area you want feedback on].`,
      tone: "Technical, honest, humble",
      postType: "Show HN",
      status: "draft",
    };
  }

  return {
    id: generateId(),
    communityId: community.id,
    communityName: community.name,
    platform: "hackernews",
    title: `Ask HN: How do you handle ${getCoreProblem(product)}?`,
    body: `I have been working on a project in the ${product.category.replace("-", " ")} space and keep running into the question of how ${product.targetAudience} deal with ${getCoreProblem(product)}.

What tools or approaches are you currently using? What is missing from the existing options?

Context: I am building ${product.name} (${product.description}) and want to make sure I am solving a real problem in the right way.`,
    tone: "Curious, technical, genuine",
    postType: "Ask HN",
    status: "draft",
  };
}

function generateProductHuntTemplate(product: ProductProfile): PostTemplate {
  return {
    id: generateId(),
    communityId: "product-hunt",
    communityName: "Product Hunt",
    platform: "producthunt",
    title: `${product.name} -- ${product.description.slice(0, 55)}`,
    body: `Hey Product Hunt!

I am excited to share ${product.name} -- a tool I built specifically for ${product.targetAudience}.

The problem: ${getCoreProblem(product)}

The solution: ${product.description}

Key features:
- [Feature 1 with benefit]
- [Feature 2 with benefit]
- [Feature 3 with benefit]

Why I built this:
[Your personal story - 2-3 sentences about what drove you to build this]

What is next:
- [Upcoming feature 1]
- [Upcoming feature 2]

I would love your feedback! What feature would make this a must-have for you?

-- [Your name], maker of ${product.name}`,
    tone: "Enthusiastic but genuine",
    postType: "Product Launch",
    status: "draft",
  };
}

function generateGenericTemplate(product: ProductProfile, community: Community): PostTemplate {
  return {
    id: generateId(),
    communityId: community.id,
    communityName: community.name,
    platform: community.platform,
    title: `${product.name}: Built for ${product.targetAudience}`,
    body: `I have been working on ${product.name} -- ${product.description}

The core problem: ${getCoreProblem(product)}

Built for: ${product.targetAudience}

I would love feedback from this community. What do you think?

[Adapt this template to match ${community.name}'s specific format and culture]`,
    tone: "Friendly and genuine",
    postType: community.bestPostType,
    status: "draft",
  };
}

function getCoreProblem(product: ProductProfile): string {
  const desc = product.description.toLowerCase();
  if (desc.includes("help") || desc.includes("solve")) {
    return product.description.split(".")[0].toLowerCase();
  }
  return `the challenge ${product.targetAudience} face with ${product.category.replace("-", " ")} tools`;
}

export function generateTemplates(product: ProductProfile, communities: Community[]): PostTemplate[] {
  return communities.map((community) => {
    switch (community.platform) {
      case "reddit":
        return generateRedditTemplate(product, community);
      case "hackernews":
        return generateHNTemplate(product, community);
      case "producthunt":
        return generateProductHuntTemplate(product);
      default:
        return generateGenericTemplate(product, community);
    }
  });
}
