// Site configuration — replace with your own values
export const siteConfig = {
  siteName: "Your Tool Name",
  siteUrl: "https://yourdomain.com",
  siteDescription: "Your site description here.",
  defaultOgImage: "/og-image.png",
  twitterHandle: "@yourhandle",
};

// Example tools — add your own following this structure
export const tools = [
  {
    slug: "bold-text-generator",
    title: "Bold Text Generator",
    h1: "Bold Text Generator",
    description: "Generate bold Unicode text for Instagram, Discord, and more.",
    intro: "Make your text stand out with bold Unicode fonts.",
    category: "font-style",
    transformKey: "bold",
    keywords: "bold text generator, bold font, bold letters",
    relatedSlugs: ["italic-text-generator", "cursive-text-generator"],
    howToUse: {
      title: "How to Use",
      steps: [
        "Type your text in the input box",
        "Your text is instantly converted",
        "Click Copy and paste anywhere"
      ]
    },
    useCases: ["Instagram bios", "Discord usernames", "TikTok captions"],
    faq: [
      {
        question: "Is this free?",
        answer: "Yes, completely free with no registration required."
      }
    ]
  },
  {
    slug: "italic-text-generator",
    title: "Italic Text Generator",
    h1: "Italic Text Generator",
    description: "Generate italic Unicode text for social media.",
    intro: "Add style to your text with italic Unicode fonts.",
    category: "font-style",
    transformKey: "italic",
    keywords: "italic text generator, italic font, slanted text",
    relatedSlugs: ["bold-text-generator", "cursive-text-generator"],
    howToUse: {
      title: "How to Use",
      steps: [
        "Type your text in the input box",
        "Your text is instantly converted",
        "Click Copy and paste anywhere"
      ]
    },
    useCases: ["Instagram captions", "Discord messages", "Twitter posts"],
    faq: [
      {
        question: "Is this free?",
        answer: "Yes, completely free with no registration required."
      }
    ]
  },
  {
    slug: "cursive-text-generator",
    title: "Cursive Text Generator",
    h1: "Cursive Text Generator",
    description: "Generate cursive Unicode text for social media.",
    intro: "Transform your text into elegant cursive script.",
    category: "font-style",
    transformKey: "cursive",
    keywords: "cursive text generator, script font, cursive letters",
    relatedSlugs: ["bold-text-generator", "italic-text-generator"],
    howToUse: {
      title: "How to Use",
      steps: [
        "Type your text in the input box",
        "Your text is instantly converted",
        "Click Copy and paste anywhere"
      ]
    },
    useCases: ["Instagram bios", "Discord usernames", "TikTok captions"],
    faq: [
      {
        question: "Is this free?",
        answer: "Yes, completely free with no registration required."
      }
    ]
  },
];

export function getAllTools() {
  return tools;
}

export function getToolBySlug(slug) {
  return tools.find(t => t.slug === slug);
}

export function getRelatedTools(slugs) {
  return tools.filter(t => slugs.includes(t.slug));
}
