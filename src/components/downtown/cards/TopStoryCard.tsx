import Image from "next/image";

import type { TopStory } from "../data";

type TopStoryCardProps = {
  story: TopStory;
};

export default function TopStoryCard({ story }: TopStoryCardProps) {
  return (
    <article
      data-topstory-card
      className="flex w-full flex-col bg-white"
    >
      <div className="relative h-40 w-full md:h-44">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="px-6 py-6 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-400">
          {story.category}
        </p>
        <h3 className="mt-3 h-12 overflow-hidden text-sm font-semibold leading-6 text-zinc-900">
          {story.title}
        </h3>
        <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-zinc-400">
          {story.date}
        </p>
      </div>
    </article>
  );
}
