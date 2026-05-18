import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-bg-primary text-text-primary px-4">
      <div className="text-center">
        <h1 className="text-7xl font-extrabold mb-4 text-accent">404</h1>
        <h2 className="text-3xl font-bold mb-2">Page Not Found</h2>
        <p className="text-lg text-text-secondary mb-8">
          Oops! The page you’re looking for doesn’t exist or has been moved.<br />
          Let’s get you back to something creative!
        </p>
        <Link href="/" className="inline-block px-8 py-3 rounded-lg bg-accent text-accent-text font-medium hover:bg-blue-600 transition-colors">
          Go Home
        </Link>
      </div>
      <div className="mt-12 opacity-60">
        <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="100" cy="100" rx="80" ry="15" fill="#2563EB" fillOpacity="0.1" />
          <rect x="60" y="30" width="80" height="60" rx="16" fill="#2563EB" fillOpacity="0.15" />
          <rect x="80" y="50" width="40" height="20" rx="6" fill="#2563EB" fillOpacity="0.25" />
        </svg>
      </div>
    </main>
  );
}
