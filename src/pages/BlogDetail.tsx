import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { getCategoryIcon } from "@/components/blog/categoryIcons";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { BlogCover } from "@/components/blog/BlogCover";
import NotFound from "@/pages/NotFound";

export default function BlogDetail() {
  const { slug = "" } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  const sorted = [...blogPosts].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  const idx = sorted.findIndex((p) => p.slug === post.slug);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  const related = blogPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        (p.category === post.category || p.tags.some((t) => post.tags.includes(t)))
    )
    .slice(0, 3);

  const Icon = getCategoryIcon(post.category);
  const dateFormatted = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const url = `https://ntechinfra.example/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: [post.image],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: "N TECH INFRA" },
    publisher: { "@type": "Organization", name: "N TECH INFRA" },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={post.image} />
        <meta property="article:published_time" content={post.publishedAt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={post.image} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article>
        <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 hero-mesh">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-fade-b" />
          <div className="shell relative py-14 sm:py-20">
            <nav
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-brand">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-brand">Blog</Link>
              <span>/</span>
              <span className="text-slate-900 dark:text-white font-medium">{post.category}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="icon-tile-lg">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="eyebrow-pill">{post.category}</span>
              </div>
              <h1 className="h1 mt-5">{post.title}</h1>
              <p className="lede mt-4">{post.excerpt}</p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-brand" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-brand" />
                  {dateFormatted}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-brand" />
                  {post.readTime}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="tag-brand">{t}</span>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-soft">
                <BlogCover
                  src={post.image}
                  alt={post.imageAlt}
                  category={post.category}
                  aspect="wide"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <MarkdownContent content={post.content} />

              <div className="mt-12 grid gap-4 border-t border-slate-200 dark:border-slate-800 pt-8 sm:grid-cols-2">
                {prev ? (
                  <Link to={`/blog/${prev.slug}`} className="card-interactive group">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      <ArrowLeft className="h-3.5 w-3.5" /> Previous
                    </span>
                    <p className="mt-2 font-bold text-slate-900 dark:text-white group-hover:text-brand">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {next ? (
                  <Link to={`/blog/${next.slug}`} className="card-interactive group text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      Next <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <p className="mt-2 font-bold text-slate-900 dark:text-white group-hover:text-brand">
                      {next.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              {related.length > 0 && (
                <div className="card">
                  <p className="eyebrow">Related articles</p>
                  <ul className="mt-4 space-y-3">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          to={`/blog/${r.slug}`}
                          className="group block rounded-lg p-2 hover:bg-brand/5"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-brand">
                            {r.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {r.readTime}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="card bg-navy text-white">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Need help?
                </p>
                <h2 className="display mt-2 text-2xl">Discuss your project</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Talk to our engineering team about architecture, AI, cloud, or modernization.
                </p>
                <Link to="/contact" className="btn bg-white text-slate-900 mt-5 w-full">
                  Contact us <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </article>
    </>
  );
}