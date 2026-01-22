export type LatestItem = {
  title: string;
  category: string;
  image: string;
};

export type TopStory = {
  category: string;
  title: string;
  date: string;
  image: string;
};

export type TickerItem = {
  title: string;
  image: string;
};

export type MainStory = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
};

export type MiniStory = {
  category: string;
  title: string;
  image: string;
};

export type SidebarStory = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  badgeColor: string;
  author: string;
  date: string;
};

export const latestItems: LatestItem[] = [
  {
    title: "Unconventional workouts that torch fat and sculpt muscle",
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "Millions of indigenous people may lose voting rights",
    category: "Politics",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "Criminals cut Punjab, it's track Olympia",
    category: "World",
    image:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "President jokes about video refusing to sign",
    category: "Nation",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "Guarda officers target farmers to demolish houses",
    category: "Local",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=160&q=80",
  },
];

export const opinionItems = [
  "Two shows share a history of murders and gangster lore",
  "Finland has an education system the other countries should follow",
  "Women in politics: urgency of quota system for women in regional elections",
  "Chief's PM bans on/off on Wimbledon campaign strategy",
];

export const sections = [
  "Home",
  "News",
  "Politics",
  "Business",
  "Nation",
  "Culture",
  "Opinion",
  "Lifestyle",
  "Sports",
];

export const menuSections = [...sections, "Travel"];

export const topStories: TopStory[] = [
  {
    category: "Sports",
    title:
      "Annual open water swim returns to Western Australia in February with a record-breaking roster",
    date: "August 10, 2018",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Culture",
    title:
      'The Sacred Balinese "Fire Horse" Dance returns as Sanghyang Jaran takes the main stage',
    date: "February 17, 2020",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Lifestyle",
    title:
      "A digital media startup grows up with millennial women and a bold new editorial mission",
    date: "August 10, 2018",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Business",
    title:
      "China to build Indonesia's longest bridge in North Kalimantan as trade lanes expand",
    date: "August 8, 2018",
    image:
      "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Sports",
    title:
      "China's Peng banned and fined after Wimbledon corruption attempt shocks the tour",
    date: "August 9, 2018",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Nation",
    title:
      "City council approves riverfront housing incentives as downtown growth accelerates",
    date: "August 12, 2018",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Opinion",
    title:
      "Why urban greenspaces matter more than you think for health, climate, and community",
    date: "August 13, 2018",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Politics",
    title:
      "Parliament debates new transportation funding package amid budget pressure",
    date: "August 14, 2018",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Culture",
    title:
      "The midnight market draws record crowds this weekend as vendors expand",
    date: "August 15, 2018",
    image:
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Lifestyle",
    title:
      "Inside the quiet cafes fueling a creative boom and late-night collaborations",
    date: "August 16, 2018",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
  },
];

export const tickerItems: TickerItem[] = [
  {
    title: "Presidential Train now available for Jakartans traveling to Bandung",
    image:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "A digital media startup growing up with millennial women",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "Indonesia to offer infrastructure projects at IMF-World Bank",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=160&q=80",
  },
];

export const mainStory: MainStory = {
  category: "Politics",
  title: '"Election was rigged" says opposition, police confirm three dead',
  excerpt:
    "When we got out of the glass bottle of your tears and when we could escape like the squirrels in the...",
  image:
    "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  author: "John Doe",
  date: "February 17, 2020",
};

export const miniStories: MiniStory[] = [
  {
    category: "Travel",
    title: "Sun-drenched escapes and a coastal mind reset",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Culture",
    title: "Inside the studio shaping a new visual language",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  },
];

export const sidebarStories: SidebarStory[] = [
  {
    category: "Opinion",
    title: 'Democratic party politician calls Praabow "cardboard general"',
    excerpt:
      "Even the old powerful Putin has no control about the blind test in an almost monochromatic life...",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
    badgeColor: "bg-yellow-500",
    author: "John Doe",
    date: "August 10, 2018",
  },
  {
    category: "Lifestyle",
    title: "Google tracks location data even when users turn service off",
    excerpt:
      "Even the old powerful Putin has no control about the blind test in an almost monochromatic life...",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=80",
    badgeColor: "bg-red-500",
    author: "John Doe",
    date: "August 14, 2018",
  },
];
