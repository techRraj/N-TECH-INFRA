import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { PageBanner } from "@/components/common/PageBanner";
import { Reveal } from "@/components/animations/Reveal";
import { blogPosts } from "@/data/blogPosts";
import { getCategoryIcon } from "@/components/blog/categoryIcons";
import { BlogCover } from "@/components/blog/BlogCover";
import { cn } from "@/utils/cn";

const PER_PAGE = 6;

export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const sorted = useMemo(
    () => [...blogPosts].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)),
    []
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(sorted.map((p) => p.category)))],
    [sorted]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.join(" ").toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [sorted, query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <>
      <Seo
        title="Engineering Blog — React, AI, Cloud, Security & Enterprise Tech | N TECH INFRA"
        description="In-depth technology guides from N TECH INFRA: React, TypeScript, Node.js, Python, RAG chatbots, AWS, Docker, Kubernetes, PostgreSQL, security, and enterprise integration."
        path="/blog"
      />

      <PageBanner
        eyebrow="Engineering Blog"
        breadcrumb="Blog"
        icon={BookOpen}
        title="Engineering insights & technology guides."
        description="Practical deep dives on frontend architecture, backend performance, applied AI, cloud, security, databases, and enterprise systems."
        stats={[
          { label: "Articles", value: String(sorted.length) },
          { label: "Topics", value: String(categories.length - 1) },
          { label: "Updated", value: "2026" },
        ]}
      />

      <section className="section">
        <div className="shell">
          {/* Search + Category Filters */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles, tags, technologies…"
                aria-label="Search articles"
                className="input !pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                    category === cat
                      ? "bg-brand text-white shadow-brand"
                      : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-brand/50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          {pagePosts.length === 0 ? (
            <div className="mt-12 card text-center py-12">
              <p className="font-semibold text-slate-900 dark:text-white">
                No articles match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setPage(1);
                }}
                className="btn-ghost mt-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pagePosts.map((post, i) => {
                const Icon = getCategoryIcon(post.category);
                return (
                  <Reveal key={post.slug} delay={i * 0.04}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="card-interactive group flex h-full flex-col overflow-hidden !p-0"
                    >
                      <BlogCover
                        src={post.image}
                        alt={post.imageAlt}
                        category={post.category}
                        className="border-b border-slate-200 dark:border-slate-800"
                      />
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between">
                          <div className="icon-tile">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="tag-brand">{post.category}</span>
                        </div>
                        <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                          {post.title}
                        </h2>
                        <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                          {post.excerpt}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {post.tags.slice(0, 3).map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3 text-xs text-slate-500 dark:text-slate-400">
                          <span>{post.readTime}</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-brand">
                            Read article <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {filtered.length > PER_PAGE && (
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Page {safePage} of {totalPages} · {filtered.length} articles
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="btn-ghost !px-3 !py-2 text-xs disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const n = i + 1;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      aria-current={safePage === n ? "page" : undefined}
                      className={cn(
                        "grid h-9 w-9 place-items-center rounded-full text-xs font-semibold transition-all",
                        safePage === n
                          ? "bg-brand text-white"
                          : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand/50"
                      )}
                    >
                      {n}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="btn-ghost !px-3 !py-2 text-xs disabled:opacity-40"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}