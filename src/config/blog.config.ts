/**
 * Tek özelleştirme noktası — projeler arası yalnızca bu dosyayı + MDX içeriğini güncelleyin.
 */
export const blogConfig = {
  siteName: "Acme",
  siteUrl: "https://example.com",
  tagline: "Product insights for builders.",

  eyebrow: "THE PRODUCT PLAYBOOK",
  heroTitle: "Guides & strategies for serious builders.",
  heroDescription:
    "Practical playbooks on growth, workflows, and product decisions—written by the team behind your product.",

  logo: {
    iconSrc: "/blog/logo-icon.svg",
    text: "Acme",
  },

  header: {
    blogLabel: "Blog",
    allArticlesLabel: "All Articles",
    cta: {
      label: "Open App",
      href: "/",
      external: false,
    },
  },

  search: {
    placeholder: "Search guides, strategies, or topics…",
    shortcutHint: "⌘K",
  },

  index: {
    featuredBadge: "Featured",
    latestSectionTitle: "Latest Playbooks & Guides",
    readGuideLabel: "Read guide",
    postsPerPage: 9,
    visibleTags: 6,
  },

  bottomCta: {
    eyebrow: "The operating system",
    title: "Ship faster with the toolkit your team already uses.",
    description:
      "Stop context switching. Start batching work and measuring what matters with one focused workflow.",
    buttonLabel: "Get started",
    buttonHref: "/",
  },

  article: {
    allArticlesLabel: "All articles",
    tocTitle: "On this page",
    relatedTitle: "Related Reading",
    topicsTitle: "Topics",
    sidebar: {
      title: "Acme",
      url: "https://example.com",
      urlLabel: "example.com",
      description:
        "The toolkit for serious operators. Plan, ship, and measure without burning out.",
    },
    footerCta: {
      eyebrow: "Built for builders",
      title: "Grow without burning out.",
      description:
        "Join teams using Acme to stay consistent every week.",
      buttonLabel: "Try free",
      buttonHref: "/",
    },
    inlineCta: {
      eyebrow: "Toolkit",
      title: "Struggling to stay consistent?",
      description: "Batch your work in minutes and track what converts.",
      buttonLabel: "Explore features",
      buttonHref: "/",
    },
  },

  footer: {
    tagline: "The Product Playbook",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "App", href: "/" },
      { label: "Privacy", href: "/privacy" },
    ],
    social: [{ label: "Twitter", href: "https://twitter.com" }],
    copyright: (year: number) => `© ${year} Acme. All rights reserved.`,
  },

  colors: {
    background: "#FCFCFA",
    accent: "#FF4F00",
    accentMuted: "#FFF0E8",
  },

  defaultAuthor: {
    name: "Editorial Team",
    avatar: "/blog/logo-icon.svg",
  },
} as const;

export type BlogConfig = typeof blogConfig;