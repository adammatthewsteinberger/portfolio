import Link from 'next/link';
import { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/blogUtils';
import { OG_IMAGE } from '@/lib/seo';
import { ESSAYS_PATH, essaysSection } from '@/data/essays';
import { WRITING_ARTICLES_PATH, writingArticlesSection } from '@/data/writingArticles';
import { LEARN, LEARN_BLURB } from '@/data/learn';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Blog posts on AI and automation, a free 33-article series on AI chatbots for business, and his books.',
  alternates: { canonical: '/writing' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Writing | Adam Matthew Steinberger',
    description:
      'Blog posts on AI and automation, a free 33-article series on AI chatbots for business, and his books.',
    url: 'https://vibewithadam.matthewsteinberger.com/writing',
  },
};

export default function WritingPage() {
  const postCount = getAllBlogPosts().length;

  return (
    <div>
      <section className="container mx-auto px-4 pt-8 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
          Writing
        </h1>
        <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
          Where I think out loud about AI, architecture, and the business of building software.
        </p>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto grid grid-cols-1 gap-6">
          <Link
            href="/blog"
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Blog</h2>
            <p className="text-[var(--color-text-muted)]">
              {postCount} posts on AI development, chatbots, and business technology, including
              what&apos;s buzzing right now.
            </p>
          </Link>
          <Link
            href={ESSAYS_PATH}
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
              {essaysSection.title}
            </h2>
            <p className="text-[var(--color-text-muted)]">{essaysSection.description}</p>
          </Link>
          <Link
            href={WRITING_ARTICLES_PATH}
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
              {writingArticlesSection.title}
            </h2>
            <p className="text-[var(--color-text-muted)]">{writingArticlesSection.description}</p>
          </Link>
          <Link
            href="/novice-to-navigator"
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
              Novice to Navigator
            </h2>
            <p className="text-[var(--color-text-muted)]">
              A free, 33-article series that takes you from &ldquo;what is AI, really?&rdquo; to
              confidently evaluating a custom chatbot build. No technical background required.
            </p>
          </Link>
          <Link
            href="/books"
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Books</h2>
            <p className="text-[var(--color-text-muted)]">
              Adam&apos;s books on Amazon, including the Living Waters Space Trilogy and
              Engineering Influence, each linked by format.
            </p>
          </Link>
          <a
            href={LEARN.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] hover:border-[var(--color-accent-blue)]/50 rounded-xl p-6 no-underline transition-colors"
          >
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">{LEARN.name}</h2>
            <p className="text-[var(--color-text-muted)]">{LEARN_BLURB}</p>
          </a>
        </div>
      </section>
    </div>
  );
}
