// // app/blog/[slug]/page.tsx
// import Navbar from "@/components/shared/navbar copy/Navbar";
// import bgImage from "@/assets/service.png";

// interface BlogPost {
//   id: number;
//   title: { rendered: string };
//   content: { rendered: string };
//   date: string;
//   yoast_head_json?: { title?: string; description?: string };
//   _embedded?: any;
// }

// // =========================
// // SEO Metadata (Server-side)
// // =========================
// export async function generateMetadata({ params }: { params: { slug: string } }) {
//   try {
//     const res = await fetch(
//       `https://conversation.thetradinghub.com/wp-json/wp/v2/posts?slug=${params.slug}&_embed`
//     );
//     const data = await res.json();
//     const post = data?.[0];

//     if (!post) return {};

//     return {
//       title: post.yoast_head_json?.title || post.title.rendered,
//       description: post.yoast_head_json?.description || "",
//       openGraph: {
//         title: post.yoast_head_json?.title || post.title.rendered,
//         description: post.yoast_head_json?.description || "",
//         images: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url
//           ? [{ url: post._embedded["wp:featuredmedia"][0].source_url }]
//           : [],
//       },
//     };
//   } catch {
//     return {};
//   }
// }

// // =========================
// // Blog Detail Page (Server Component)
// // =========================
// export default async function BlogDetailsPage({ params }: { params: { slug: string } }) {
//   try {
//     const res = await fetch(
//       `https://conversation.thetradinghub.com/wp-json/wp/v2/posts?slug=${params.slug}&_embed`
//     );

//     if (!res.ok) throw new Error("Failed to fetch post");

//     const data = await res.json();
//     const post: BlogPost = data?.[0];

//     if (!post) {
//       return (
//         <div className="min-h-screen flex items-center justify-center text-red-500">
//           Blog post not found
//         </div>
//       );
//     }

//     const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

//     return (
//       <div
//         className="relative min-h-screen bg-cover bg-center"
//         style={{ backgroundImage: `url(${bgImage.src})` }}
//       >
//         {/* Navbar */}
//         <div className="relative z-50">
//           <Navbar />
//         </div>

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/30 z-0" />

//         {/* Content */}
//         <section className="relative z-10 py-16 lg:py-24">
//           <div className="container mx-auto px-6 max-w-6xl">
//             {/* Featured Image */}
//             {featuredImage && (
//               <img
//                 src={featuredImage}
//                 alt={post.title.rendered}
//                 className="w-full h-[420px] object-cover rounded-2xl mb-12"
//               />
//             )}

//             {/* Title */}
//             <h1
//               className="mb-2 text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent"
//               dangerouslySetInnerHTML={{ __html: post.title.rendered }}
//             />

//             {/* Post Date */}
//             <p className="text-gray-400 mb-12">
//               {new Date(post.date).toLocaleDateString(undefined, {
//                 year: "numeric",
//                 month: "long",
//                 day: "numeric",
//               })}
//             </p>

//             {/* Post Content */}
//             <article
//               className="
//                 prose 
//                 prose-invert 
//                 max-w-none
//                 prose-h1:hidden
//                 prose-h2:text-3xl prose-h2:font-semibold prose-h2:mt-12
//                 prose-h3:text-2xl prose-h3:font-semibold prose-h3:mt-8
//                 prose-p:text-gray-200 prose-p:leading-relaxed
//                 prose-li:text-gray-200
//                 prose-a:text-[#4DD0FF] prose-a:underline hover:prose-a:opacity-80
//                 prose-img:rounded-xl
//                 prose-img:mx-auto
//                 prose-img:my-8
//                 prose-strong:text-white
//                 prose-blockquote:border-l-[#4DD0FF]
//                 prose-blockquote:text-gray-300
//               "
//               dangerouslySetInnerHTML={{ __html: post.content.rendered }}
//             />
//           </div>
//         </section>
//       </div>
//     );
//   } catch (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-red-500">
//         Failed to load blog details
//       </div>
//     );
//   }
// }
