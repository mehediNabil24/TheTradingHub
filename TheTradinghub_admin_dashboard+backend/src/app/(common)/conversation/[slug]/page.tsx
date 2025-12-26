/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import type { Metadata } from "next";
import Navbar from "@/components/shared/navbar copy/Navbar";
import bgImage from "@/assets/service.png";

// --------------------------
// Types
// --------------------------
interface BlogPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  yoast_head_json?: {
    title?: string;
    description?: string;
  };
  _embedded?: any;
}

interface BlogDetailsPageProps {
  params: Promise<{ slug: string }>;
}

// --------------------------
// Helpers
// --------------------------
const stripHtml = (html: string) =>
  html.replace(/(<([^>]+)>)/gi, "").trim();

// --------------------------
// SEO Metadata (SSG + ISR)
// --------------------------
export async function generateMetadata({
  params,
}: BlogDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(
      `https://conversation.thetradinghub.com/wp-json/wp/v2/posts?slug=${slug}&_embed`,
      { next: { revalidate: 3600 } } // ✅ ISR
    );

    if (!res.ok) return {};

    const data: BlogPost[] = await res.json();
    const post = data?.[0];
    if (!post) return {};

    const canonicalUrl = `https://thetradinghub.com/conversation/${slug}`;

    const descriptionFallback =
      post.excerpt?.rendered
        ? stripHtml(post.excerpt.rendered).slice(0, 160)
        : stripHtml(post.content.rendered).slice(0, 160);

    const title =
      post.yoast_head_json?.title || stripHtml(post.title.rendered);

    const description =
      post.yoast_head_json?.description || descriptionFallback;

    // Featured image or fallback logo
    const fallbackImage = "https://thetradinghub.com/logo.png";
    const featuredImage =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || fallbackImage;

    return {
      title,
      description,

      // ✅ FORCE canonical to main domain
      alternates: {
        canonical: canonicalUrl,
      },

      openGraph: {
        type: "article",
        title,
        description,
        url: canonicalUrl,
        siteName: "The Trading Hub",
        images: [{ url: featuredImage }],
      },

      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [featuredImage],
        site: "@TheTradingHubAI",
        creator: "@TheTradingHubAI",
      },
    };
  } catch {
    return {};
  }
}

// --------------------------
// Blog Details Page
// --------------------------
export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;

  try {
    const res = await fetch(
      `https://conversation.thetradinghub.com/wp-json/wp/v2/posts?slug=${slug}&_embed`,
      { next: { revalidate: 3600 } } // ✅ ISR
    );

    if (!res.ok) throw new Error("Failed to fetch post");

    const data: BlogPost[] = await res.json();
    const post = data?.[0];

    if (!post) {
      return (
        <div className="min-h-screen flex items-center justify-center text-red-500">
          Blog post not found
        </div>
      );
    }

    const featuredImage =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

    return (
      <div
        className="relative min-h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage.src})` }}
      >
        {/* Navbar */}
        <div className="relative z-50">
          <Navbar />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30 z-0" />

        {/* Content */}
        <section className="relative z-10 py-16 lg:py-24">
          <div className="container mx-auto px-6 max-w-6xl">
            {/* Featured Image */}
            {featuredImage && (
              <img
                src={featuredImage}
                alt={stripHtml(post.title.rendered)}
                className="w-full h-[420px] object-cover rounded-2xl mb-12"
              />
            )}

            {/* Title */}
            <h1
              className="mb-2 text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />

            {/* Date */}
            <p className="text-gray-400 mb-12">
              {new Date(post.date).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            {/* Content */}
            <article
              className="
                text-justify
                prose prose-invert max-w-none
                prose-h1:hidden
                prose-h2:text-3xl prose-h2:font-semibold prose-h2:mt-12
                prose-h3:text-2xl prose-h3:font-semibold prose-h3:mt-8
                prose-p:text-gray-200 prose-p:leading-relaxed
                prose-li:text-gray-200
                prose-a:text-[#4DD0FF] prose-a:underline
                prose-img:rounded-xl prose-img:mx-auto prose-img:my-8
                prose-strong:text-white
                prose-blockquote:border-l-[#4DD0FF]
                prose-blockquote:text-gray-300
              "
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />
          </div>
        </section>
      </div>
    );
  } catch {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load blog details
      </div>
    );
  }
}
