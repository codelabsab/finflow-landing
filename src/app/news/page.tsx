import type { Metadata } from "next";
import Link from "next/link";
import { format, isValid, parseISO } from "date-fns";
import { sv } from "date-fns/locale";

import { Badge } from "~/components/Badge";
import { getAllPosts } from "~/lib/news";

function getValidDate(dateString: string | undefined | null): Date | null {
  if (!dateString) return null;
  try {
    const date = parseISO(dateString);
    return isValid(date) ? date : null;
  } catch {
    return null;
  }
}

function formatDate(dateString: string | undefined | null): string {
  const date = getValidDate(dateString);
  if (!date) return "";
  return format(date, "yyyy-MM-dd", { locale: sv });
}

export const metadata: Metadata = {
  title: "Nyheter | Finflow",
  description: "Senaste nyheterna från Finflow",
};

export default function NewsPage() {
  const posts = getAllPosts();

  // Sort posts by date, most recent first
  const sortedPosts = [...posts].sort((a, b) => {
    const dateA = getValidDate(a.date);
    const dateB = getValidDate(b.date);

    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;

    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="px-3">
      <section
        aria-labelledby="news-title"
        className="animate-slide-up-fade mb-20"
        style={{
          animationDuration: "600ms",
          animationFillMode: "backwards",
        }}
      >
        <div className="flex justify-center">
          <Badge>Nyheter</Badge>
        </div>
        <h1 className="mt-2 bg-gradient-to-br from-gray-900 to-gray-800 bg-clip-text py-2 text-center text-4xl font-bold tracking-tighter text-transparent dark:from-gray-50 dark:to-gray-300 sm:text-6xl md:text-6xl">
          Senaste Uppdateringarna
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-gray-700 dark:text-gray-400">
          Håll dig uppdaterad med de senaste funktionerna och ändringarna
        </p>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sortedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/news/${post.slug}`}
            className="group rounded-lg border border-gray-200 p-6 transition-colors hover:border-brand-primary dark:border-gray-800"
          >
            <article>
              {post.date && (
                <time className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(post.date)}
                </time>
              )}
              <h2 className="mt-2 text-xl font-semibold group-hover:text-brand-primary">
                {post.title}
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {post.description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                {post.author.avatar && (
                  <img
                    src={encodeURI(post.author.avatar)}
                    alt={`Bild på ${post.author.name}`}
                    className="h-6 w-6 rounded-full"
                  />
                )}
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {post.author.name}
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
