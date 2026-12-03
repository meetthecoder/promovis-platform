import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import RevealObserver from "@/components/fx/RevealObserver";
import PostCard from "@/components/insights/PostCard";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { getPost, getPosts } from "@/lib/cms";

type Params = PageProps<"/insights/[slug]">["params"];

export async function generateStaticParams() {
  const posts = await getPosts();
  // Cache Components needs at least one param at build time; an unknown slug simply 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found — Promovis Marketing" };
  return {
    title: `${post.title} — Promovis Marketing`,
    description: post.excerpt,
    openGraph: post.image ? { images: [post.image] } : undefined,
  };
}

export default function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<ArticleSkeleton />}>
          <Article params={params} />
        </Suspense>
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}

async function Article({ params }: { params: Params }) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const more = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <header className="relative overflow-hidden bg-ink px-5 pb-40 pt-44 md:px-10 md:pb-52 md:pt-52">
        <div className="pointer-events-none absolute -left-[10vmax] top-0 h-[50vmax] w-[50vmax] rounded-full bg-brand/20 blur-[150px]" />
        <div className="relative mx-auto max-w-5xl">
          <BackLink />
          <div data-reveal="up" className="mt-10 flex flex-wrap items-center gap-3 text-xs text-white/55">
            <span className="rounded-full border border-white/20 px-3 py-1 uppercase tracking-[0.2em] text-white/80">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>{post.read}</span>
          </div>
          <h1 data-reveal="up" className="mt-6 text-[10vw] font-medium leading-[1] tracking-[-0.045em] md:text-[4.6vw]">
            {post.title}
          </h1>
          <p data-reveal="up" className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl">
            {post.excerpt}
          </p>
        </div>
      </header>

      <div className="relative rounded-t-[40px] bg-paper px-5 pb-32 text-ink md:rounded-t-[64px] md:px-10 md:pb-44">
        <div className="mx-auto max-w-5xl">
          <div className="relative -top-24 aspect-[16/9] overflow-hidden rounded-[28px] shadow-2xl md:-top-32">
            {post.image ? (
              <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
            ) : (
              <>
                <div className="absolute inset-0" style={{ background: post.gradient }} />
                <div className="grid-lines absolute inset-0 opacity-20" />
              </>
            )}
          </div>
          {/* Article HTML is sanitised by the backend (nh3) before it is stored. */}
          <div className="article-body mx-auto -mt-8 max-w-2xl md:-mt-12" dangerouslySetInnerHTML={{ __html: post.body }} />
        </div>

        {more.length > 0 && (
          <div className="mx-auto mt-28 max-w-[1440px] border-t border-ink/10 pt-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-ink/50">More from the studio</p>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {more.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function BackLink() {
  return (
    <Link href="/insights" className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
      All articles
    </Link>
  );
}

function ArticleSkeleton() {
  return (
    <div aria-busy className="bg-ink px-5 pb-40 pt-44 md:px-10 md:pb-52 md:pt-52">
      <div className="mx-auto max-w-5xl animate-pulse">
        <BackLink />
        <div className="mt-10 h-6 w-48 rounded-full bg-white/10" />
        <div className="mt-8 h-14 w-full rounded-2xl bg-white/10 md:h-20" />
        <div className="mt-4 h-14 w-2/3 rounded-2xl bg-white/10 md:h-20" />
        <div className="mt-10 h-5 w-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  );
}
