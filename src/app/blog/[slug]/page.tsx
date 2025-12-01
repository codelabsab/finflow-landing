
import { format } from "date-fns";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getPostBySlug } from "~/lib/blog";

const components = {
  h1: (props: any) => (
    <h1
      {...props}
      className="mt-8 scroll-m-20 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50"
    />
  ),
  h2: (props: any) => (
    <h2
      {...props}
      className="mt-10 scroll-m-20 border-t border-gray-200 pt-8 text-3xl font-semibold tracking-tight text-gray-900 dark:border-gray-800 dark:text-gray-50"
    />
  ),
  h3: (props: any) => (
    <h3
      {...props}
      className="mt-8 scroll-m-20 text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50"
    />
  ),
  p: (props: any) => (
    <p
      {...props}
      className="leading-7 text-gray-600 dark:text-gray-300 [&:not(:first-child)]:mt-6"
    />
  ),
  ul: (props: any) => (
    <ul
      {...props}
      className="my-6 ml-6 list-disc text-gray-600 dark:text-gray-300 [&>li]:mt-2"
    />
  ),
  strong: (props: any) => (
    <strong
      {...props}
      className="font-semibold text-gray-900 dark:text-gray-50"
    />
  ),
  Image: (props: any) => (
    <Image
      {...props}
      className="rounded-lg border border-gray-200 dark:border-gray-800"
    />
  ),
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = format(new Date(post.date), "MMMM d, yyyy");

  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <article className="prose prose-lg dark:prose-invert mx-auto">
        {/* Header Section */}
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
            {post.title}
          </h1>
          <div className="flex items-center justify-center space-x-4 text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              {post.author?.avatar && (
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="mr-2 h-8 w-8 rounded-full"
                />
              )}
              <span className="font-medium">{post.author?.name}</span>
            </div>
            <span>•</span>
            <time dateTime={post.date}>{formattedDate}</time>
          </div>
        </header>

        {/* Content Section */}
        <div className="prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-3xl prose-h3:text-2xl prose-p:text-gray-600 prose-p:leading-relaxed dark:prose-p:text-gray-300">
          <MDXRemote source={post.content} components={components} />
        </div>
      </article>
    </div>
  );
}
