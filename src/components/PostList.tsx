import Link from "next/link";
import { formatDate, posts } from "@/data/posts";

export default function PostList() {
  return (
    <ul className="mt-7 divide-y divide-border border-y border-border">
      {posts.map((p) => (
        <li key={p.slug} className="py-5">
          <Link href={`/blog/${p.slug}`} className="text-cyan font-bold text-lg underline decoration-border underline-offset-4 hover:text-green hover:decoration-green transition-colors">{p.title}</Link>
          <p className="mt-2 max-w-[68ch]">{p.summary}</p>
          <p className="mt-1 text-sm text-text-dim"><time dateTime={p.date}>{formatDate(p.date)}</time></p>
        </li>
      ))}
    </ul>
  );
}
