import { Container } from '@/components/layout/Container';

export const metadata = {
  title: 'Terms of Service',
};

export default function TermsPage() {
  return (
    <main className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">Terms of Service</h1>
        <p className="text-text-secondary leading-relaxed mb-4">
          By using this website, you agree to use its content for informational purposes only.
        </p>
        <p className="text-text-secondary leading-relaxed mb-4">
          All portfolio content remains intellectual property of the owner unless otherwise stated.
        </p>
        <p className="text-text-secondary leading-relaxed">
          Project timelines, pricing, and scope are confirmed separately through direct communication.
        </p>
      </Container>
    </main>
  );
}
