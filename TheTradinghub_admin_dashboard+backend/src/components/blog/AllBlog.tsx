// /* eslint-disable @typescript-eslint/no-explicit-any */

// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Blogs | The Trading Hub",
//   description:
//     "Read the latest trading insights, market analysis, and expert articles from The Trading Hub.",
//   alternates: {
//     canonical: "https://thetradinghub.com/blog",
//   },
//   openGraph: {
//     title: "Blogs | The Trading Hub",
//     description:
//       "Explore expert-written blogs on trading strategies, market trends, and financial insights.",
//     url: "https://thetradinghub.com/blog",
//     siteName: "The Trading Hub",
//     images: [
//       {
//         url: "https://thetradinghub.com/og/blog.jpg",
//         width: 1200,
//         height: 630,
//         alt: "The Trading Hub Blogs",
//       },
//     ],
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Blogs | The Trading Hub",
//     description:
//       "Latest trading blogs, tips, and market insights from The Trading Hub.",
//     images: ["https://thetradinghub.com/og/blog.jpg"],
//   },
// };

// import bgImage from "@/assets/service.png";

// import Link from "next/link";

// interface BlogPost {
//   id: number;
//   slug: string;
//   title: { rendered: string };
//   excerpt: { rendered: string };
//   date: string;
//   _embedded?: any;
// }

// /**
//  * ISR: revalidate every 1 hour
//  */
// export const revalidate = 3600;

// async function getPosts(): Promise<BlogPost[]> {
//   const res = await fetch(
//     "https://conversation.thetradinghub.com/wp-json/wp/v2/posts?_embed",
//     {
//       next: { revalidate: 3600 }, // ✅ ISR caching
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch posts");
//   }

//   return res.json();
// }

// export default async function AllBlogsPage() {
//   let posts: BlogPost[] = [];

//   try {
//     posts = await getPosts();
//   } catch (error) {
//     return (
//       <div className="text-center text-red-500 py-20">
//         Failed to load blogs
//       </div>
//     );
//   }

//   return (
//     <div
//       className="relative bg-cover bg-no-repeat"
//       style={{
//         backgroundImage: `url(${bgImage.src})`,
//         backgroundSize: "100% 100%",
//         backgroundPosition: "center",
//       }}
//     >
//       <div className="absolute inset-0 bg-black/30"></div>

//       <section className="relative py-16 lg:py-24">
//         <div className="container mx-auto px-6">
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {posts.map((post) => {
//               const featuredImage =
//                 post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

//               return (
//                 <div
//                   key={post.id}
//                   className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col"
//                 >
//                   {/* IMAGE */}
//                   {featuredImage && (
//                     <img
//                       src={featuredImage}
//                       alt={post.title.rendered}
//                       className="w-full h-48 object-cover"
//                     />
//                   )}

//                   <div className="p-6 space-y-4 flex flex-col flex-1">
//                     <div className="space-y-0">
//                     {/* TITLE */}
//                     <h3
//                       className="text-lg  font-bold bg-gradient-to-t  from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent"
//                       dangerouslySetInnerHTML={{
//                         __html: post.title.rendered,
//                       }}
//                     />

//                     <p className="text-sm text-gray-400">
//     {new Date(post.date).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     })}
//   </p>
//   </div>

//                     {/* EXCERPT */}
//                     <div
//                       className="text-sm text-gray-300 leading-relaxed"
//                       dangerouslySetInnerHTML={{
//                         __html: post.excerpt.rendered,
//                       }}
//                     />

//                     {/* READ MORE */}
//                     <div className="mt-auto">
//                       <Link
//                         href={`/blog/${post.slug}`}
//                         className="inline-block mt-4 px-5 py-2 rounded-lg bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] text-white text-sm font-semibold hover:opacity-90 transition"
//                       >
//                         Read More →
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
