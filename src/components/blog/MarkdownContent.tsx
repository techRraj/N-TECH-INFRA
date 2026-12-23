import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }: { children?: ReactNode }) => (
            <h2 className="mt-10 mb-3 font-serif text-2xl sm:text-3xl text-slate-900 dark:text-white">{children}</h2>
          ),
          h3: ({ children }: { children?: ReactNode }) => (
            <h3 className="mt-8 mb-2 text-xl font-bold text-slate-900 dark:text-white">{children}</h3>
          ),
          p: ({ children }: { children?: ReactNode }) => (
            <p className="mb-4 leading-relaxed text-slate-700 dark:text-slate-300">{children}</p>
          ),
          ul: ({ children }: { children?: ReactNode }) => (
            <ul className="mb-5 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">{children}</ul>
          ),
          ol: ({ children }: { children?: ReactNode }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300">{children}</ol>
          ),
          li: ({ children }: { children?: ReactNode }) => <li className="leading-relaxed">{children}</li>,
          a: ({ children, href }: { children?: ReactNode; href?: string }) => (
            <a href={href} className="font-medium text-brand hover:underline" target="_blank" rel="noreferrer">{children}</a>
          ),
          strong: ({ children }: { children?: ReactNode }) => (
            <strong className="font-bold text-slate-900 dark:text-white">{children}</strong>
          ),
          blockquote: ({ children }: { children?: ReactNode }) => (
            <blockquote className="my-6 border-l-4 border-brand/50 bg-brand/5 px-4 py-3 italic text-slate-700 dark:text-slate-300">{children}</blockquote>
          ),
          code: ({ children, className }: { children?: ReactNode; className?: string }) => {
            if (className?.includes("language-")) {
              return (
                <code className="block overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-[12.5px] leading-relaxed text-slate-200">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[0.85em] text-brand dark:text-blue-300">
                {children}
              </code>
            );
          },
          pre: ({ children }: { children?: ReactNode }) => <pre className="my-5">{children}</pre>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}