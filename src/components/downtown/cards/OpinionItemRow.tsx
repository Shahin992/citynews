type OpinionItemRowProps = {
  item: string;
};

export default function OpinionItemRow({ item }: OpinionItemRowProps) {
  return (
    <li className="flex gap-2 border-b border-zinc-200 pb-3 text-sm text-zinc-700 last:border-b-0 last:pb-0">
      <span className="text-zinc-400">&rsaquo;</span>
      <span>{item}</span>
    </li>
  );
}
