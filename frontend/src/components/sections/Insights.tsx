import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import PostCard from "@/components/insights/PostCard";
import type { PostSummary } from "@/lib/cms";

export default function Insights({ posts }: { posts: PostSummary[] }) {
  return (
    <section className="relative bg-paper px-5 pb-28 text-ink md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1440px] border-t border-ink/10 pt-24 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="06" label="Insights" className="text-ink/50" />
            <h2 className="mt-6 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.6vw]">
              <Lines
                lines={[
                  <>
                    Notes from the <em className="font-serif font-normal italic text-brand">studio.</em>
                  </>,
                ]}
              />
            </h2>
          </div>
          <Link data-reveal="up" href="/insights" className="group flex items-center gap-2 text-sm font-medium">
            <span className="link-underline">All articles</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
