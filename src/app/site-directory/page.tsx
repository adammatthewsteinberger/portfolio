import Link from 'next/link';
import MultipleCTAs from '@/components/MultipleCTAs';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { OG_IMAGE } from '@/lib/seo';
import { ESSAYS_PATH, essaysSection } from '@/data/essays';
import { WRITING_ARTICLES_PATH, writingArticlesSection } from '@/data/writingArticles';
import { LEARN, LEARN_BLURB } from '@/data/learn';

export const metadata: Metadata = {
  title: 'Site Directory',
  description:
    'Complete site directory: every page on Adam Matthew Steinberger\'s site, from Try vibey (for developers, nonprofits, universities, and governments and military) to the open-source projects, case studies, and writing.',
  alternates: {
    canonical: '/site-directory',
  },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Site Directory | Adam Matthew Steinberger',
    description: 'Every page on the site in one place.',
    url: 'https://vibewithadam.matthewsteinberger.com/site-directory',
  },
};

const pages = [
  { icon: 'fa-home', color: 'gold', title: 'Home', description: 'The whole pitch in one scroll.', href: '/', cta: 'Visit Home' },
  { icon: 'fa-hands-helping', color: 'blue', title: 'Try vibey', description: 'Run your first project with vibey: the commands, what to expect, what it offers nonprofits, the research paper and book for universities, and what it offers governments and the military.', href: '/join-me', cta: 'Get Started' },
  { icon: 'fa-user', color: 'purple', title: 'My Story', description: 'Background, career timeline, and how I approach architecture work.', href: '/story', cta: 'Read My Story' },
  { icon: 'fa-layer-group', color: 'blue', title: 'Expertise', description: 'The ten technical pillars: AI/ML, RAG, architecture, Azure, and more.', href: '/expertise', cta: 'See Expertise' },
  { icon: 'fa-diagram-project', color: 'green', title: 'Work', description: 'Case studies from thirteen-plus years of shipping software.', href: '/work', cta: 'Browse Work' },
  { icon: 'fa-code-branch', color: 'purple', title: 'Open Source', description: 'vibey, its *loop engines, vibey-gh, vibey-bootstrap, and vibey-skills. One MIT-licensed repository, one PyPI distribution.', href: '/open-source', cta: 'See Open Source' },
  { icon: 'fa-comments', color: 'green', title: 'Ask about Adam', description: 'A small RAG chat that answers questions about Adam\'s work and vibey from this site\'s own content.', href: '/chat', cta: 'Ask a Question' },
  { icon: 'fa-pen-nib', color: 'coral', title: 'Writing', description: 'Blog, the free Novice to Navigator article series, and his books.', href: '/writing', cta: 'Start Reading' },
  { icon: 'fa-pen-nib', color: 'purple', title: essaysSection.title, description: essaysSection.description, href: ESSAYS_PATH, cta: 'Read the Essays' },
  { icon: 'fa-book-open', color: 'purple', title: writingArticlesSection.title, description: writingArticlesSection.description, href: WRITING_ARTICLES_PATH, cta: 'Read the Articles' },
  { icon: 'fa-graduation-cap', color: 'green', title: LEARN.name, description: LEARN_BLURB, href: LEARN.url, cta: LEARN.cta },
  { icon: 'fa-newspaper', color: 'coral', title: 'Blog', description: 'AI, automation, and architecture, including what\'s buzzing right now.', href: '/blog', cta: 'Read the Blog' },
  { icon: 'fa-graduation-cap', color: 'gold', title: 'Novice to Navigator', description: 'A free 33-article series on AI chatbots for business.', href: '/novice-to-navigator', cta: 'Start Learning' },
  { icon: 'fa-book', color: 'gold', title: 'Books', description: 'His books on Amazon, including the Living Waters Space Trilogy.', href: '/books', cta: 'See Books' },
  { icon: 'fa-file-signature', color: 'blue', title: 'Freelance', description: 'Fixed-scope packages: codebase and security reviews, RAG chatbots, LLM gateways, identity governance, and AI security readiness.', href: '/freelance', cta: 'See the Packages' },
  { icon: 'fa-briefcase', color: 'green', title: 'Hire Me', description: 'Target roles, availability, Staff-level evidence, and how I work.', href: '/hire-me', cta: 'See the Details' },
  { icon: 'fa-envelope', color: 'blue', title: 'Contact', description: 'Send a message directly.', href: '/contact', cta: 'Contact Me' },
  { icon: 'fa-shield-halved', color: 'purple', title: 'Privacy Policy', description: 'How this site handles data and cookies.', href: '/privacy', cta: 'Read Privacy Policy' },
];

// Tailwind can't resolve template-literal class names at build time, so the
// per-color classes are spelled out in full here, with no interpolation.
const colorClasses: Record<string, { border: string; text: string }> = {
  gold: { border: 'border-[var(--color-accent-gold)]/30', text: 'text-[var(--color-accent-gold)]' },
  blue: { border: 'border-[var(--color-accent-blue)]/30', text: 'text-[var(--color-accent-blue)]' },
  green: { border: 'border-[var(--color-accent-green)]/30', text: 'text-[var(--color-accent-green)]' },
  purple: { border: 'border-[var(--color-accent-purple)]/30', text: 'text-[var(--color-accent-purple)]' },
  coral: { border: 'border-[var(--color-accent-coral)]/30', text: 'text-[var(--color-accent-coral)]' },
};

export default function SiteDirectoryPage() {
  return (
    <>
      <section className="container mx-auto px-4 text-center pt-4 pb-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-green)] bg-clip-text text-transparent">
          Site Directory
        </h1>
      </section>

      <section className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {pages.map((page) => {
            const colors = colorClasses[page.color];
            return (
            <div
              key={page.href}
              className={`bg-[var(--color-dark-card)] border ${colors.border} rounded-xl p-6 text-center`}
            >
              <Icon name={page.icon} className="text-4xl ${colors.text} mb-4" />
              <h5 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">{page.title}</h5>
              <p className="text-[var(--color-text-muted)] mb-4">{page.description}</p>
              <Link
                href={page.href}
                className="inline-flex items-center px-4 py-2 border-2 border-[var(--color-text-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)] hover:text-[var(--color-dark-bg)] rounded-lg transition-colors no-underline font-medium"
              >
                {page.cta}
              </Link>
            </div>
            );
          })}
          <div className="md:col-span-2 bg-[var(--color-dark-card)] border border-[var(--color-accent-purple)]/30 rounded-xl p-6 text-center max-w-md mx-auto w-full">
            <Icon name="envelope-open-text" className="text-4xl text-[var(--color-accent-blue)] mb-4" />
            <h5 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Newsletter</h5>
            <p className="text-[var(--color-text-muted)] mb-4">Get occasional writing updates.</p>
            <a
              href="https://eepurl.com/jiYXCQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 border-2 border-[var(--color-text-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)] hover:text-[var(--color-dark-bg)] rounded-lg transition-colors no-underline font-medium"
            >
              Subscribe
            </a>
          </div>
        </div>
      </section>

      <MultipleCTAs />
    </>
  );
}
