import type { Metadata } from "next";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import RevealObserver from "@/components/fx/RevealObserver";
import PostCard from "@/components/insights/PostCard";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { getPosts } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Insights — Promovis Marketing",
  description: "Ideas and practical advice on branding, content, social media and performance marketing.",
};

export default async function InsightsPage() {
  const posts = await getPosts();

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink px-5 pb-24 pt-44 md:px-10 md:pb-32 md:pt-56">
          <div className="pointer-events-none absolute -right-[10vmax] -top-[10vmax] h-[50vmax] w-[50vmax] rounded-full bg-brand/20 blur-[150px]" />
          <div className="relative mx-auto max-w-[1440px]">
            <Eyebrow index="✦" label="Insights" />
            <h1 className="mt-8 text-[15vw] font-medium leading-[0.9] tracking-[-0.055em] md:text-[9vw]">
              <Lines
                lines={[
                  "Notes from",
                  <>
                    the <em className="font-serif font-normal italic text-brand-light">studio.</em>
                  </>,
                ]}
              />
            </h1>
            <p data-reveal="up" className="mt-10 max-w-xl text-lg leading-relaxed text-white/60">
              Practical thinking on brands, content and growth, from the people doing the work.
            </p>
          </div>
        </section>

        <section className="relative rounded-t-[40px] bg-paper px-5 pb-36 pt-20 text-ink md:rounded-t-[64px] md:px-10 md:pb-48 md:pt-28">
          <div className="mx-auto max-w-[1440px]">
            {posts.length > 0 ? (
              <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post, i) => (
                  <PostCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            ) : (
              <div data-reveal="up" className="mx-auto max-w-lg py-16 text-center">
                <p className="font-serif text-4xl italic text-brand md:text-5xl">Articles coming soon.</p>
                <p className="mt-5 text-ink/60">
                  We&rsquo;re writing our first pieces. In the meantime, follow along on social media.
                </p>
              </div>
            )}
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
