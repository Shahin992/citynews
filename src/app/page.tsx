import DowntownSection from "../components/DowntownSection";
import {
  topStories as staticTopStories,
  type TopStory,
} from "../components/downtown/data";

const REVALIDATE_SECONDS = 60;
export const revalidate = REVALIDATE_SECONDS;

type PlaceholderPost = {
  id: number;
  title: string;
};

async function fetchTopStories(): Promise<TopStory[]> {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=${staticTopStories.length}`,
      {
        next: { revalidate: REVALIDATE_SECONDS },
      }
    );

    if (!response.ok) {
      throw new Error("Placeholder API request failed.");
    }

    const posts = (await response.json()) as PlaceholderPost[];

    return staticTopStories.map((story, index) => ({
      ...story,
      title: posts[index]?.title ?? story.title,
    }));
  } catch {
    return staticTopStories;
  }
}

export default async function Home() {
  const topStories = await fetchTopStories();

  return <DowntownSection initialTopStories={topStories} />;
}
