import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostSummary } from "@/lib/cms";
import { delay } from "@/lib/scroll";

export default function PostCard({ post, index = 0 }: { post: PostSummary; index?: number }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      data-reveal="zoom"
      data-cursor="Read"
      style={delay((index % 3) * 120)}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
          {post.image ? (
            <Image src={post.image} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
          ) : (
            <>
              <div className="absolute inset-0" style={{ background: post.gradient }} />
              <div className="grid-lines absolute inset-0 opacity-15" />
            </>
          )}
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur">
          {post.category}
        </span>
        <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-5 flex items-center gap-3 text-xs opacity-55">
        <span>{post.date}</span>
        <span className="h-1 w-1 rounded-full bg-current opacity-50" />
        <span>{post.read}</span>
      </div>
      <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight md:text-2xl">
        <span className="link-underline">{post.title}</span>
      </h3>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed opacity-60">{post.excerpt}</p>
    </Link>
  );
}
