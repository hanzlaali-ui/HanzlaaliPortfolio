'use client';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    date: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showToast, setShowToast] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!showToast) {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowToast(false);
      setStatus('idle');
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [showToast]);




  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('idle');
    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => form.append(key, value));
      if (file) form.append('file', file);
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: form,
      });
      if (res.ok) {
        setStatus('success');
        setShowToast(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '', date: '' });
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {showToast && status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[9999] rounded-lg border border-green-400/40 bg-green-600 px-4 py-3 text-sm font-medium text-white shadow-xl"
            role="status"
            aria-live="polite"
          >
            ✓ Message sent successfully! I&apos;ll reply soon.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="py-12 sm:py-20 border-b border-border">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-text-primary mb-4">
              Get In Touch
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl">
              Let&apos;s discuss your project and create something amazing together
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-20">
        <Container className="max-w-2xl">
          <div className="grid sm:grid-cols-2 gap-12 mb-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-text-primary mb-6">
                Contact Info
              </h2>

              <div className="space-y-6">

                <div>
                  <p className="text-sm text-text-muted uppercase tracking-wide mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:gfxhanzla@gmail.com"
                    className="text-lg text-accent hover:underline"
                  >
                    gfxhanzla@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-sm text-text-muted uppercase tracking-wide mb-1">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/923113874957"
                    className="text-lg text-accent hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </div>

                <div>
                  <p className="text-sm text-text-muted uppercase tracking-wide mb-1">
                    Social
                  </p>
                  <div className="flex gap-4">
                    <a href="https://www.instagram.com/hanzla_gfx" className="text-accent hover:underline">
                      Instagram
                    </a>
                    <a href="https://www.fiverr.com/gfxhanzla" className="text-accent hover:underline">
                      Fiverr
                    </a>
                  </div>
                </div>

                <p className="text-sm text-text-muted pt-4 border-t border-border">
                  💬 Replies within 1–12 hours
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    placeholder="Project details"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Preferred Meeting Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Upload Brief (optional)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    name="file"
                    onChange={handleFileChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
                {status === 'success' && (
                  <p className="text-green-500 text-sm mt-2">✓ Message sent successfully! I&apos;ll reply soon.</p>
                )}
                {status === 'error' && (
                  <p className="text-red-600 text-sm mt-2">Something went wrong. Please try again later.</p>
                )}
              </form>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
