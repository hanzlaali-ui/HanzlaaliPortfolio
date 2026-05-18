import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

interface BlogPostMeta {
  title: string;
  date: string;
  description: string;
  slug: string;
}

function getBlogPosts(): BlogPostMeta[] {
  const postsDir = path.join(process.cwd(), 'src', 'content', 'blog');
  const files = fs.readdirSync(postsDir);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const filePath = path.join(postsDir, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      return {
        title: data.title || 'Untitled',
        date: data.date || '',
        description: data.description || '',
        slug: file.replace(/\.md$/, ''),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function GET() {
  try {
    const posts = getBlogPosts();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch blog posts' }, { status: 500 });
  }
}
