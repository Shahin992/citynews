import Image from "next/image";

import type { MiniStory } from "../data";

type MiniStoryCardProps = {
  story: MiniStory;
};

export default function MiniStoryCard({ story }: MiniStoryCardProps) {
  return (
    <article className="bg-white shadow-sm">
      <div className="relative h-36 w-full">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-2 px-4 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {story.category}
        </p>
        <h3 className="text-base font-semibold">{story.title}</h3>
      </div>
    </article>
  );
}
