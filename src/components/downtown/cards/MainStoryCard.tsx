import Image from "next/image";

import type { MainStory } from "../data";

type MainStoryCardProps = {
  story: MainStory;
};

export default function MainStoryCard({ story }: MainStoryCardProps) {
  return (
    <article className="relative bg-white shadow-sm">
      <div className="relative h-64 w-full sm:h-80">
        <Image
          src={story.image}
          alt={story.title}
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute -bottom-16 left-6 right-6 bg-white px-8 py-6 shadow-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {story.category}
        </p>
        <h2 className="mt-2 text-[22px] font-semibold leading-snug text-zinc-900 sm:text-2xl">
          {story.title}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
          <span className="italic">by</span>
          <span className="font-semibold uppercase tracking-[0.2em] text-zinc-900">
            {story.author}
          </span>
          <span className="text-zinc-300">•</span>
          <span>{story.date}</span>
        </div>
        <p className="mt-4 text-sm leading-6 text-zinc-600">
          {story.excerpt}
        </p>
        <button
          type="button"
          className="mt-4 border border-zinc-200 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900"
        >
          Read More
        </button>
      </div>
      <div className="h-28" />
    </article>
  );
}
