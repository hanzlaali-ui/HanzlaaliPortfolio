import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), 'src', 'content', 'blog');
  const files = fs.readdirSync(postsDir);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      slug: file.replace(/\.md$/, ''),
    }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.data.title,
    description: post.data.description,
    openGraph: {
      title: post.data.title,
      description: post.data.description,
    },
  };
}

function getPost(slug: string) {
  const postPath = path.join(process.cwd(), 'src', 'content', 'blog', `${slug}.md`);
  if (!fs.existsSync(postPath)) return null;
  const file = fs.readFileSync(postPath, 'utf8');
  return matter(file);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return notFound();

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{post.data.title}</h1>
        <p className="text-sm text-muted-foreground mb-8">{new Date(post.data.date).toLocaleDateString()}</p>
        <article className="blog-content max-w-none text-base md:text-lg leading-8 text-text-primary">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ ...props }) => <p {...props} className="mb-6 leading-8 text-text-primary" />,
              h2: ({ ...props }) => <h2 {...props} className="mt-10 mb-4 text-2xl md:text-3xl font-semibold leading-tight text-text-primary" />,
              h3: ({ ...props }) => <h3 {...props} className="mt-8 mb-3 text-xl md:text-2xl font-semibold leading-snug text-text-primary" />,
              ul: ({ ...props }) => <ul {...props} className="mb-7 pl-6 list-disc space-y-2 text-text-primary" />,
              ol: ({ ...props }) => <ol {...props} className="mb-7 pl-6 list-decimal space-y-2 text-text-primary" />,
              li: ({ ...props }) => <li {...props} className="leading-8" />,
              strong: ({ ...props }) => <strong {...props} className="font-semibold text-text-primary" />,
              img: ({ ...props }) => (
                <img
                  {...props}
                  className="w-full rounded-xl border border-border my-10"
                  loading="lazy"
                />
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </article>
      </div>
    </main>
  );
}
