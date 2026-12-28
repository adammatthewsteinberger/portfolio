import Link from 'next/link';
import type { Metadata } from 'next';
import InlineCode from '@/components/InlineCode';
import {
  VIBEY,
  academiaItems,
  audiences,
  firstRunSteps,
  governmentClaims,
  nonprofitClaims,
  thingsToTry,
} from '@/data/audiences';
import Dialogue from '@/components/Dialogue';
import { INVITATION, quickstart } from '@/data/quickstart';
import { OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Try vibey: A Free AI Principal Software Engineer',
  description:
    'vibey is a free and open-source AI principal software engineer for your Claude Code or Codex session. One command installs it. Here is how to run your first project, and what it offers nonprofits, universities, and governments.',
  alternates: { canonical: '/join-me' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Try vibey: A Free AI Principal Software Engineer | Adam Matthew Steinberger',
    description:
      'How to run your first project with vibey, what it offers nonprofits, the research paper and book for universities, and what it offers governments and the military.',
    url: 'https://vibewithadam.matthewsteinberger.com/join-me',
  },
};

const CARD = 'bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-xl';
const LINK = 'text-[var(--color-accent-blue)] hover:underline';

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

export default function JoinMePage() {
  return (
    <div>
      {/* Bottom line up front: who this page is for, in priority order. */}
      <section className="container mx-auto px-4 pt-8 pb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">Try vibey</h1>
        <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
          <External href={VIBEY.repo}>vibey</External> is a free and open-source AI principal
          software engineer that works beside Claude Code and Codex. Its first stable release came
          out in December 2026, and one command installs it.
        </p>
        <p className="mt-4 text-[var(--color-text-primary)] max-w-2xl mx-auto">{INVITATION}</p>
        <nav aria-label="Sections on this page" className="mt-8">
          <ol className="flex flex-wrap justify-center gap-3 list-none pl-0">
            {audiences.map((audience, i) => (
              <li key={audience.id}>
                <a
                  href={`#${audience.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-accent-blue)]/40 text-[var(--color-text-primary)] hover:border-[var(--color-accent-blue)] no-underline text-sm font-medium"
                >
                  <span className="font-mono text-[var(--color-accent-blue)]">{String(i + 1).padStart(2, '0')}</span>
                  {audience.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="mt-6 text-[var(--color-text-muted)]">
          <a href="mailto:adam@matthewsteinberger.com" className={LINK}>adam@matthewsteinberger.com</a>
        </p>
      </section>

      {/* 1. Developers */}
      <section id="developers" aria-labelledby="developers-heading" className="container mx-auto px-4 py-10 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent-blue)] mb-2">01 · Developers</p>
          <h2 id="developers-heading" className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Run it on your own machine
          </h2>
          <p className="text-[var(--color-text-muted)]">
            AI coding agents write code fast. Shipping it well still takes an engineer: someone to pin
            down the requirement, check the result, and pick the work back up after a crash or when one
            vendor&apos;s credits run out at 2am. vibey does that part. It questions you until the
            specification is testable, builds each piece in its own git worktree, runs the checks,
            repairs what fails, and brings the result back for your decision.
          </p>
          <p className="text-[var(--color-text-muted)]">
            It&apos;s MIT licensed, and one command installs it. The whole family lives in{' '}
            <External href={VIBEY.repo}>one repository</External>: vibey, the <code>*loop</code> engines,
            vibey-gh, vibey-skills, and vibey-bootstrap.
          </p>
          <p className="text-[var(--color-text-muted)]">
            Why it can&apos;t lose your work when an agent dies, in one page:{' '}
            <Link href="/work/vibey-conductor" className={LINK}>how vibey works</Link>.
          </p>

          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mt-10 mb-2">How to try it</h3>
          <p className="text-[var(--color-text-muted)] mb-4">
            You need macOS or Linux and one Claude Code login. The installer takes about fifteen
            minutes, plus the download of a local model that stays off until you switch it on.
          </p>
          <ol className="space-y-2 list-none pl-0">
            {quickstart.map((step) => (
              <li key={step.cmd} className={`${CARD} p-4`}>
                <pre className="mb-1 overflow-x-auto"><code>{step.cmd}</code></pre>
                <p className="text-sm text-[var(--color-text-muted)] mb-0">{step.note}</p>
              </li>
            ))}
          </ol>
          <p className="text-[var(--color-text-muted)] mt-4">
            Good to know before you start: the default engine bills your own Claude account, and
            spending is uncapped until you set <code>--max-cycle-dollars</code> or{' '}
            <code>--max-cycle-turns</code>. The README keeps{' '}
            <External href={VIBEY.limits}>the current list of limits</External>.
          </p>

          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mt-10 mb-4">What your first run is like</h3>
          <ol className="space-y-4 list-none pl-0">
            {firstRunSteps.map((step, i) => (
              <li key={step.title} className={`${CARD} p-5`}>
                <h4 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
                  <span className="font-mono text-[var(--color-accent-blue)] mr-2">{i + 1}.</span>
                  {step.title}
                </h4>
                <p className="text-sm text-[var(--color-text-muted)] mb-0">
                  <InlineCode text={step.body} />
                </p>
                <Dialogue dialogue={step.dialogue} label={`${step.title}, explained`} />
              </li>
            ))}
          </ol>

          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mt-10 mb-4">Good first things to try</h3>
          <div className="space-y-4">
            {thingsToTry.map((idea) => (
              <div key={idea.title} className={`${CARD} p-5`}>
                <h4 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">{idea.title}</h4>
                <p className="text-sm text-[var(--color-text-muted)] mb-2"><InlineCode text={idea.body} /></p>
                <p className="text-sm mb-0"><External href={idea.source.href}>{idea.source.label} →</External></p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mt-10 mb-2">Tell me how it went</h3>
          <p className="text-[var(--color-text-muted)]">
            Ask questions in <External href={VIBEY.discussions}>Discussions</External>,{' '}
            <External href={VIBEY.newIssue}>report a bug</External>, or email me. If you end up
            wanting to change something, it&apos;s MIT licensed and{' '}
            <External href={VIBEY.contributing}>the contributing guide</External> shows how.
          </p>

          <div className={`${CARD} border-[var(--color-accent-purple)]/30 p-6 mt-8`}>
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Dogfooding: this site is built with it</h3>
            <p className="text-[var(--color-text-muted)]">
              The full-page chat at{' '}
              <a href="https://chatwithadam.matthewsteinberger.com/" className={LINK}>chatwithadam.matthewsteinberger.com</a>{' '}
              shipped as vibey project cycle one. It had an authored spec with acceptance criteria and
              non-functional requirements. All 23 jobs went green across two engines in about fifty
              minutes, and a review gate came before the merge.
            </p>
            <p className="text-[var(--color-text-muted)] mb-0">
              It got the mechanical work right: the page, the component variant, the footer and sitemap
              entries, the tests, and the docs. A human still had to fix three things afterward: the core
              routing criterion it skipped, a relative canonical, and first-person copy on a page that
              speaks in the third person. That was months before
              the stable release, and it is why the spec, the gates, and the review are the product.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Nonprofits */}
      <section id="nonprofits" aria-labelledby="nonprofits-heading" className="container mx-auto px-4 py-10 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent-purple)] mb-2">02 · Nonprofits</p>
          <h2 id="nonprofits-heading" className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Nonprofits
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Nonprofits run on small budgets, volunteer time, and the trust of donors and funders. Software
            has to be affordable to keep, understandable by the next volunteer, and able to say what it
            did when someone asks. Here is what vibey offers against those constraints. Each claim links to
            its source, so you can check it yourself.
          </p>
          <div className="space-y-4 mt-6">
            {nonprofitClaims.map((claim) => (
              <div key={claim.title} className={`${CARD} p-5`}>
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">{claim.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  <InlineCode text={claim.body} />
                </p>
                <p className="text-sm mb-0"><External href={claim.source.href}>{claim.source.label} →</External></p>
              </div>
            ))}
          </div>

          <div className={`${CARD} border-[var(--color-accent-purple)]/30 p-6 mt-8`}>
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">How to reach me</h3>
            <p className="text-[var(--color-text-muted)]">
              Write to{' '}
              <a href="mailto:adam@matthewsteinberger.com" className={LINK}>adam@matthewsteinberger.com</a>{' '}
              with a few lines on the project and the people who would run it, or ask in{' '}
              <External href={VIBEY.discussions}>GitHub Discussions</External> if you would rather the answer
              help others too. The{' '}
              <External href={VIBEY.nonprofitDemo}>non-profit demo</External> walks one project through and
              says where it stops.
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mb-0">
              This page claims no nonprofit customer, partnership, grant, or endorsement. vibey is
              MIT-licensed open source: try it on your own hardware, against its own gates.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Universities and academia */}
      <section id="academia" aria-labelledby="academia-heading" className="container mx-auto px-4 py-10 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent-gold)] mb-2">03 · Universities and academia</p>
          <h2 id="academia-heading" className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Universities and academia
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Claims about AI agents are easy to make and hard to reproduce. vibey&apos;s design is written as
            a research paper, its whole documentation is a book, and the code that backs both is open.
            Read it, cite it, teach with it, and test it.
          </p>
          <div className="flex flex-wrap gap-3 my-6">
            <a
              href={VIBEY.paperPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent-blue)] hover:bg-[var(--color-accent-blue-light)] font-bold rounded-lg transition-colors no-underline"
              style={{ color: '#ffffff' }}
            >
              The paper (PDF)
            </a>
            <a
              href={VIBEY.paperHtml}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[var(--color-accent-blue)] text-[var(--color-accent-blue)] hover:bg-[var(--color-accent-blue)] hover:text-white font-bold rounded-lg transition-colors no-underline"
            >
              The paper (HTML)
            </a>
            <a
              href={VIBEY.bookPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[var(--color-accent-blue)] text-[var(--color-accent-blue)] hover:bg-[var(--color-accent-blue)] hover:text-white font-bold rounded-lg transition-colors no-underline"
            >
              The book (PDF)
            </a>
          </div>
          <div className="space-y-4">
            {academiaItems.map((item) => (
              <div key={item.title} className={`${CARD} p-5`}>
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">{item.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  <InlineCode text={item.body} />
                </p>
                <p className="text-sm mb-0"><External href={item.source.href}>{item.source.label} →</External></p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[var(--color-text-muted)] mt-6">
            The book also comes as an <External href={VIBEY.bookEpub}>EPUB</External> and as{' '}
            <External href={VIBEY.bookPrint}>print-ready HTML</External>, and the exact-head release
            calculus has <External href={VIBEY.releaseCalculus}>its own section of the paper</External>.
            This page claims no institutional affiliation or endorsement.
          </p>
        </div>
      </section>

      {/* 4. Governments and military */}
      <section id="governments" aria-labelledby="governments-heading" className="container mx-auto px-4 py-10 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent-green)] mb-2">04 · Governments and military</p>
          <h2 id="governments-heading" className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Governments and military
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Governments, and armed forces most of all, adopt software under the hardest obligations. Every
            artifact has to be attributable, and every automated decision has to be reconstructible after
            the fact. Work has to continue when a vendor or a network is denied, and no capability can
            depend on a supplier&apos;s continued goodwill. Here is what vibey offers against those
            obligations. Each claim links to its source, so you can check it yourself.
          </p>
          <div className="space-y-4 mt-6">
            {governmentClaims.map((claim) => (
              <div key={claim.title} className={`${CARD} p-5`}>
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">{claim.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  <InlineCode text={claim.body} />
                </p>
                <p className="text-sm mb-0"><External href={claim.source.href}>{claim.source.label} →</External></p>
              </div>
            ))}
          </div>

          <div className={`${CARD} border-[var(--color-accent-green)]/30 p-6 mt-8`}>
            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">How to reach me</h3>
            <p className="text-[var(--color-text-muted)]">
              Use official channels, and expect the same verification in return. Write from an official
              address to{' '}
              <a href="mailto:adam@matthewsteinberger.com" className={LINK}>adam@matthewsteinberger.com</a>.
              Report a security vulnerability privately, as{' '}
              <External href={VIBEY.security}>vibey&apos;s security policy</External> describes, and never in
              a public issue. Ask public questions in{' '}
              <External href={VIBEY.discussions}>GitHub Discussions</External>. The longer case, written for a
              defense institution, is{' '}
              <External href={VIBEY.governmentPage}>vibey-gh for governments</External>, and the{' '}
              <External href={VIBEY.governmentDemo}>government demo</External> walks one project through.
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mb-0">
              This page claims no government or military customer, contract, clearance, accreditation,
              or endorsement. vibey is MIT-licensed open source: evaluate it on your own hardware, against
              its own gates.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 text-center">
        <p className="text-[var(--color-text-muted)]">
          Don&apos;t see yourself here?{' '}
          <Link href="/contact" className={`${LINK} font-medium`}>Write to me →</Link>
        </p>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">
          Hiring for a Staff role? <Link href="/hire-me" className={LINK}>Everything you need is here</Link>.
        </p>
      </section>
    </div>
  );
}
