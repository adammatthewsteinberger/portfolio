import { Metadata } from 'next';
import Link from 'next/link';
import { BOOK_PIPELINE, COURSE_ENGINE, VIBEY_DISTRIBUTION, openSourcePackages, type OpenSourcePackage } from '@/data/open-source';
import { DistributionNote, PackageLinks } from '@/components/PackageLinks';
import { OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Open Source',
  description:
    'One MIT-licensed repository and one PyPI distribution, vibey-engine: vibey, a free and open-source AI principal software engineer, with the *loop engines it builds on, its release automation, a Claude Code skills marketplace, and an Azure Functions bootstrap library.',
  alternates: { canonical: '/open-source' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Open Source | Adam Matthew Steinberger',
    description:
      'One MIT-licensed repository and one PyPI distribution, vibey-engine: vibey, a free and open-source AI principal software engineer, with the *loop engines it builds on, its release automation, and a Claude Code skills marketplace.',
    url: 'https://vibewithadam.matthewsteinberger.com/open-source',
  },
};

const families: { family: OpenSourcePackage['family']; title: string; blurb: string }[] = [
  {
    family: 'loop',
    title: 'The *loop engines',
    blurb:
      'One contract, one architecture. Each engine drives a different coding agent: Claude Code by default, OpenAI Codex, or a local model you switch on. Each tells an exhausted rate-limit window apart from exhausted credits so a build can rotate to another engine and keep going.',
  },
  {
    family: 'vibey',
    title: 'vibey and its tooling',
    blurb:
      'The engineer around those agents: it interviews you, plans, builds, checks, repairs, and brings the result back for review, with deployment only if you opt in. Around it grew the release automation, the skills marketplace, and the Azure runtime layer.',
  },
];

const SITE_URL = 'https://vibewithadam.matthewsteinberger.com';

// One distribution and one repository since ADR-0037, so the
// structured data is one SoftwareSourceCode with each item in
// src/data/open-source.ts as a part, linked to its source directory. Generated,
// so it can never list something the page doesn't.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: 'vibey',
  description:
    'A free and open-source AI principal software engineer: a copilot for a Claude Code or Codex session, with its engines, release automation, skills marketplace, and platform library.',
  codeRepository: VIBEY_DISTRIBUTION.repo,
  url: VIBEY_DISTRIBUTION.pypi,
  programmingLanguage: 'Python',
  license: 'https://opensource.org/licenses/MIT',
  author: { '@id': `${SITE_URL}/#person` },
  hasPart: openSourcePackages.map((pkg) => ({
    '@type': 'SoftwareSourceCode',
    name: pkg.name,
    description: pkg.description,
    codeRepository: pkg.links[0]?.href ?? VIBEY_DISTRIBUTION.repo,
  })),
};

function PackageCard({ pkg }: { pkg: OpenSourcePackage }) {
  return (
    <div className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl p-6">
      <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">{pkg.name}</h3>
      <p className="text-[var(--color-accent-blue)] font-medium text-sm mb-3">{pkg.tagline}</p>
      <p className="text-[var(--color-text-muted)] mb-4">{pkg.description}</p>
      <div className="flex flex-wrap gap-3">
        <PackageLinks pkg={pkg} className="text-sm font-medium text-[var(--color-accent-blue)] hover:underline" />
      </div>
    </div>
  );
}

export default function OpenSourcePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="container mx-auto px-4 pt-8 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
          Open Source
        </h1>
        <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
          MIT licensed, and all of it readable before you ever talk to me.
        </p>
        <DistributionNote className="mt-4 text-[var(--color-text-muted)] max-w-2xl mx-auto" />
      </section>

      {families.map((group) => (
        <section key={group.family} className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">{group.title}</h2>
            <p className="text-[var(--color-text-muted)] mb-6">{group.blurb}</p>
            <div className="space-y-6">
              {openSourcePackages
                .filter((pkg) => pkg.family === group.family)
                .map((pkg) => (
                  <PackageCard key={pkg.name} pkg={pkg} />
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">Also open source</h2>
          <p className="text-[var(--color-text-muted)] mb-6">
            More MIT-licensed projects, each with its own repository.
          </p>
          <div className="space-y-6">
          <div className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl p-6">
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">{BOOK_PIPELINE.name}</h3>
            <p className="text-[var(--color-accent-blue)] font-medium text-sm mb-3">{BOOK_PIPELINE.tagline}</p>
            <p className="text-[var(--color-text-muted)] mb-4">{BOOK_PIPELINE.description}</p>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <a href={BOOK_PIPELINE.repo} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                Source
              </a>
              <a href={BOOK_PIPELINE.pypi} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                PyPI
              </a>
              <Link href={BOOK_PIPELINE.caseStudy} className="text-[var(--color-accent-blue)] hover:underline">
                Case study
              </Link>
            </div>
          </div>
          <div className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl p-6">
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">{COURSE_ENGINE.name}</h3>
            <p className="text-[var(--color-accent-blue)] font-medium text-sm mb-3">{COURSE_ENGINE.tagline}</p>
            <p className="text-[var(--color-text-muted)] mb-4">{COURSE_ENGINE.description}</p>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <a href={COURSE_ENGINE.repo} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                Source
              </a>
              <a href={COURSE_ENGINE.quickstart} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                Quick start
              </a>
              <a href={COURSE_ENGINE.decisions} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                Decision records
              </a>
              <a href={COURSE_ENGINE.site} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-blue)] hover:underline">
                See it running: Learn with Adam
              </a>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 text-center">
        <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
          Want to run the whole stack, contribute, or just say hi?{' '}
          <Link href="/join-me" className="text-[var(--color-accent-blue)] hover:underline">
            Join me
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
