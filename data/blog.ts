export interface BlogPost {
  title: string;
  description: string;
  date: string;
  slug: string;
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Introducing Dai: The Native Future of Calendars",
    description:
      "Today, we're officially rebranding Calx to Dai and introducing a host of new features that make calendar management feel like magic.",
    date: "February 6, 2026",
    slug: "introducing-dai",
  },
  {
    title: "5 Ways to Master Your Agenda with Intelligent Scrolling",
    description:
      "Intelligent scrolling is more than just a fancy animation. It's a fundamental rethink of how you interact with your daily schedule.",
    date: "January 28, 2026",
    slug: "master-your-agenda",
  },
];
