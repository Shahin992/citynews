import Image from "next/image";

import type { SidebarStory } from "../data";

type SidebarStoryCardProps = {
  story: SidebarStory;
};

export default function SidebarStoryCard({ story }: SidebarStoryCardProps) {
  return (
    <article className="bg-white shadow-sm">
      <div className="relative h-40 w-full">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white ${story.badgeColor}`}
        >
          {story.category}
        </span>
      </div>
      <div className="space-y-2 px-4 py-4">
        <h3 className="text-base font-semibold leading-snug">{story.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
          <span>by</span>
          <span className="font-semibold uppercase tracking-[0.2em] text-zinc-900">
            {story.author}
          </span>
          <span className="text-zinc-300">•</span>
          <span>{story.date}</span>
        </div>
        <p className="text-xs leading-5 text-zinc-600">{story.excerpt}</p>
      </div>
    </article>
  );
}
