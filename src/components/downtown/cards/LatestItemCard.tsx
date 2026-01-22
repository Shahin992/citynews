import Image from "next/image";

import type { LatestItem } from "../data";

type LatestItemCardProps = {
  item: LatestItem;
};

export default function LatestItemCard({ item }: LatestItemCardProps) {
  return (
    <li className="flex gap-4 border-b border-zinc-200 pb-4 last:border-b-0 last:pb-0">
      <Image
        src={item.image}
        alt={item.title}
        width={56}
        height={56}
        className="h-14 w-14 flex-shrink-0 object-cover"
      />
      <p className="text-sm font-semibold leading-5 text-zinc-900">
        {item.title}
      </p>
    </li>
  );
}
