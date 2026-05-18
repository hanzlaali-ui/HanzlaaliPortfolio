import { Container } from '@/components/layout/Container';

export const metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <main className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">Privacy Policy</h1>
        <p className="text-text-secondary leading-relaxed mb-4">
          Your privacy matters. This portfolio only collects information you submit through contact forms.
        </p>
        <p className="text-text-secondary leading-relaxed mb-4">
          Submitted information is used only to respond to inquiries and is not sold to third parties.
        </p>
        <p className="text-text-secondary leading-relaxed">
          If you want your submitted information removed, contact us through the contact page.
        </p>
      </Container>
    </main>
  );
}
