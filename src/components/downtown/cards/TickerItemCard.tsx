import Image from "next/image";

import type { TickerItem } from "../data";

type TickerItemCardProps = {
  item: TickerItem;
};

export default function TickerItemCard({ item }: TickerItemCardProps) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-semibold text-zinc-700">
      <Image
        src={item.image}
        alt={item.title}
        width={40}
        height={32}
        className="h-8 w-10 object-cover"
      />
      <span className="max-w-[170px]">{item.title}</span>
    </div>
  );
}
