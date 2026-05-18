

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface BlogPostMeta {
  title: string;
  date: string;
  description: string;
  slug: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPostMeta[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch blog posts from API (cached by ISR on the API route)
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/blog-posts', {
          next: { revalidate: 60 }, // ISR with 60-second cache
        });
        if (response.ok) {
          const data = await response.json();
          setPosts(data);
        }
      } catch (error) {
        console.error('Failed to fetch blog posts:', error);
        setPosts([]);
      }
    };
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Blog</h1>
        <p className="text-lg mb-8 text-muted-foreground">
          Welcome to my blog! Here you’ll find articles, tutorials, and updates about web development, design, and my personal projects.
        </p>
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search blog posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        {posts.length === 0 ? (
          <div className="border border-border rounded-lg p-8 bg-card shadow-md">
            <h2 className="text-2xl font-semibold mb-2">No posts yet</h2>
            <p className="text-muted-foreground">Check back soon for new content.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredPosts.map((post) => (
              <div key={post.slug} className="border border-border rounded-lg p-6 bg-card shadow-md">
                <h2 className="text-2xl font-semibold mb-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-sm text-muted-foreground mb-2">{new Date(post.date).toLocaleDateString()}</p>
                <p className="text-text-secondary mb-2">{post.description}</p>
                <Link href={`/blog/${post.slug}`} className="text-accent hover:underline text-sm font-medium">Read more →</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
