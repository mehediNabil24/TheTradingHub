/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import type { Metadata } from "next";
import Link from "next/link";
import bgImage from "@/assets/service.png";
import BlogHero from "@/components/blog/BlogHero";

interface BlogPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  _embedded?: any;
}

const CANONICAL_URL = "https://thetradinghub.com/conversation";
const OG_IMAGE = "https://thetradinghub.com/og/conversation.jpg";
const POSTS_PER_PAGE = 9;

/* =======================
   DYNAMIC SEO METADATA
   (BASE + PAGINATION)
======================= */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const page = Number(params?.page || 1);

  const prev =
    page > 1
      ? page === 2
        ? "/conversation"
        : `/conversation?page=${page - 1}`
      : undefined;

  const next = `/conversation?page=${page + 1}`;

  return {
    title: "Conversation | The Trading Hub",
    description:
      "Read the latest trading insights, market analysis, and expert articles from The Trading Hub.",
    alternates: {
      canonical: CANONICAL_URL,
    },
    openGraph: {
      title: "Conversation | The Trading Hub",
      description:
        "Explore expert-written blogs on trading strategies, market trends, and financial insights.",
      url: CANONICAL_URL,
      siteName: "The Trading Hub",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Conversation | The Trading Hub",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Conversation | The Trading Hub",
      description:
        "Read the latest trading insights, market analysis, and expert articles from The Trading Hub.",
      images: [OG_IMAGE],
      site: "@TheTradingHubAI",
    },
    other: {
      ...(prev ? { "link:prev": prev } : {}),
      ...(next ? { "link:next": next } : {}),
    },
  };
}

/* =======================
   ISR CONFIG
======================= */
export const dynamic = "force-dynamic";
export const revalidate = 3600; // 1 hour

/* =======================
   DATA FETCH (SERVER)
======================= */
async function getPosts(page: number) {
  const res = await fetch(
    `https://conversation.thetradinghub.com/wp-json/wp/v2/posts?_embed&page=${page}&per_page=${POSTS_PER_PAGE}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts: BlogPost[] = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;

  return { posts, totalPages };
}

/* =======================
   PAGE COMPONENT
======================= */
export default async function AllBlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams; // Await searchParams
  const currentPage = Number(params?.page || 1);

  let posts: BlogPost[] = [];
  let totalPages = 1;

  try {
    const data = await getPosts(currentPage);
    posts = data.posts;
    totalPages = data.totalPages;
  } catch {
    return (
      <div className="text-center text-red-500 py-20">
        Failed to load blogs
      </div>
    );
  }

  return (
    <div>
      <BlogHero />

      <div
        className="relative bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage.src})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <section className="relative py-16 lg:py-24">
          <div className="container mx-auto px-6">
            {/* BLOG GRID */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const featuredImage =
                  post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

                return (
                  <div
                    key={post.id}
                    className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col"
                  >
                    {featuredImage && (
                      <img
                        src={featuredImage}
                        alt={post.title.rendered}
                        className="w-full h-48 object-cover"
                      />
                    )}

                    <div className="p-6 space-y-4 flex flex-col flex-1">
                      <div>
                        <h3
                          className="text-lg font-bold bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent"
                          dangerouslySetInnerHTML={{
                            __html: post.title.rendered,
                          }}
                        />
                        <p className="text-sm text-gray-400">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>

                      <div
                        className="text-sm text-gray-300 leading-relaxed text-justify"
                        dangerouslySetInnerHTML={{
                          __html: post.excerpt.rendered,
                        }}
                      />

                      <div className="mt-auto">
                        <Link
                          href={`/conversation/${post.slug}`}
                          className="inline-block mt-4 px-5 py-2 rounded-lg bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] text-white text-sm font-semibold hover:opacity-90 transition"
                        >
                          Read More →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PAGINATION UI */}
            <div className="flex justify-center gap-2 mt-12 flex-wrap">
              {currentPage > 1 && (
                <Link
                  href={`/conversation?page=${currentPage - 1}`}
                  className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600"
                >
                  ← Prev
                </Link>
              )}

              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                return (
                  <Link
                    key={p}
                    href={`/conversation?page=${p}`}
                    className={`px-4 py-2 rounded-lg ${p === currentPage
                      ? "bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] text-white"
                      : "bg-slate-700 text-white hover:bg-slate-600"
                      }`}
                  >
                    {p}
                  </Link>
                );
              })}

              {currentPage < totalPages && (
                <Link
                  href={`/conversation?page=${currentPage + 1}`}
                  className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600"
                >
                  Next →
                </Link>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
