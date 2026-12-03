import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import { posts } from "@/content/home";
import { delay } from "@/lib/scroll";

export default function Insights() {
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
          <a data-reveal="up" href="#" className="group flex items-center gap-2 text-sm font-medium">
            <span className="link-underline">All articles</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {posts.map((post, i) => (
            <a key={post.title} href="#" data-reveal="zoom" data-cursor="Read" style={delay(i * 120)} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <div
                  className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  style={{ background: post.gradient }}
                />
                <div className="grid-lines absolute inset-0 opacity-15" />
                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur">
                  {post.category}
                </span>
                <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-ink/50">
                <span>{post.date}</span>
                <span className="h-1 w-1 rounded-full bg-ink/30" />
                <span>{post.read}</span>
              </div>
              <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight md:text-2xl">
                <span className="link-underline">{post.title}</span>
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
