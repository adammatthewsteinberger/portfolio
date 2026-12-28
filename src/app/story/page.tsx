import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'My Story',
  description:
    'Staff Software Architect & AI Automation Engineer in Albany, NY. Thirteen-plus years across insurance, fintech, and cybersecurity, and why I do my best work deep in AI, automation, and architecture.',
  alternates: { canonical: '/story' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'My Story | Adam Matthew Steinberger',
    description:
      'Staff Software Architect & AI Automation Engineer in Albany, NY. Thirteen-plus years of shipping RAG systems, microservices, and automation pipelines.',
    url: 'https://vibewithadam.matthewsteinberger.com/story',
    type: 'profile',
  },
};

const timeline = [
  { year: '2012', label: 'B.A. Computer Science, Skidmore College' },
  { year: '2013-2015', label: 'Town & Country Computer Services: junior engineer, insurance software' },
  { year: '2015-2019', label: 'New York State Insurance Fund: migrated VB6 to C# MVC, mentored junior devs' },
  { year: '2019-2020', label: 'Bestpass: toll billing systems, introduced automated testing to a legacy codebase' },
  { year: '2020-2021', label: 'Akmazio: led Agile delivery for a mobile networking platform' },
  { year: '2021', label: 'Certified ScrumMaster' },
  { year: '2021-2022', label: 'LeaseTrack: Python + AWS Textract for insurance document parsing' },
  { year: '2022-2023', label: 'Transcat: .NET Web APIs and React for lab equipment calibration' },
  { year: '2023-2025', label: 'Lima One Capital, Greenville SC: moved the integration layer from Mulesoft to NestJS/gRPC microservices' },
  { year: 'Mar-Aug 2025', label: 'Adam Matthew Steinberger LLC: self-hosted RAG, cloud RAG, production push notifications' },
  { year: 'Sep 2025-Aug 2026', label: 'The Vizius Group: Senior Azure & AI Development Engineer' },
  { year: 'Sep 2026', label: 'vibey on PyPI: the conductor and the whole *loop family in one MIT-licensed distribution' },
  { year: 'Oct 2026', label: 'vibey-engine: a local model runs the design interview and the build decomposition by default, with hybrid dispatch for paid overflow and the krypton apps' },
  { year: 'Nov 2026', label: 'engineering-influence on PyPI: an MIT-licensed pipeline that writes a book on a local model and builds the files KDP asks for' },
  { year: 'Dec 2026', label: 'vibey reaches its first stable release: a free and open-source AI principal software engineer for Claude Code and Codex sessions' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: 'Adam Matthew Steinberger',
    jobTitle: 'Staff Software Architect & AI Automation Engineer',
    url: 'https://vibewithadam.matthewsteinberger.com/story',
    image: 'https://vibewithadam.matthewsteinberger.com/images/profile-picture.jpg',
    address: { '@type': 'PostalAddress', addressLocality: 'Albany', addressRegion: 'NY', addressCountry: 'US' },
    sameAs: [
      'https://www.linkedin.com/in/adammatthewsteinberger/',
      'https://github.com/adammatthewsteinberger',
    ],
  },
};

export default function StoryPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="container mx-auto px-4 pt-8 pb-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Image
            src="/images/profile-picture.jpg"
            alt="Adam Matthew Steinberger"
            width={160}
            height={160}
            className="rounded-full shadow-lg mx-auto mb-6"
            priority
          />
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-3">
            My Story
          </h1>
          <p className="text-xl text-[var(--color-text-muted)]">
            Thirteen-plus years of shipping software: insurance systems, fintech, toll
            billing, and finally the AI and Azure architecture work I want to be doing.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-10 text-lg leading-relaxed text-[var(--color-text-muted)]">
          <div>
            <p>
              I&apos;m Adam Matthew Steinberger, a Staff Software Architect and AI Automation
              Engineer based in Albany, New York, and Greenville, South Carolina. I build AI systems that run inside
              enterprise environments: production platforms that handle real data, real security
              requirements, and real organizational complexity. After 13+ years, the hard part
              of the work is the design, a system shaped so that the people who inherit it
              receive a product that just works.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
              How I think about systems
            </h2>
            <p>
              Every hard problem arrives in disguise. A request for a chatbot is usually a
              question about where a company keeps what it knows. A request for automation is
              usually a question about which steps in a long manual process anyone still
              understands. I begin by taking the disguise off, and I keep asking why until the
              answer is small enough to say in one sentence.
            </p>
            <p>
              Then I hold the whole system in my head at once: the data, the people who touch
              it, the vendor behind the model, and the failure that has not happened yet. Most
              outages live in the seams between those parts, so I draw the seams first. You
              receive a design document before you receive code, because the expensive decisions
              are made before anyone opens an editor.
            </p>
            <p>
              I notice the row that does not match. In a spreadsheet, in a log, in a RAG
              pipeline, the one document that contradicts the other nine hundred is usually the
              one that matters. Averaging it away is how a system goes quietly wrong, so I follow
              that row until I know why it differs. The same instinct is why the documentation is
              a deliverable, written as the work happens.
            </p>
            <p>
              When I automate a process, I look for the few steps that carry the weight and give
              the rest to the machine. A model earns its place by passing checks I write for it,
              I run those checks on a local model before I trust any vendor&apos;s claim, and a
              person approves every step that matters.
            </p>
            <p>
              I learn a domain to the bottom. Insurance, toll billing, lab calibration, identity
              governance, and payroll each arrived unfamiliar, and each time I stayed until I
              could draw the whole of it from memory and explain it to a junior engineer. That
              habit lets me join a team in the middle of a hard problem and contribute to it.
            </p>
            <p>
              I hold myself to a plain test: if I cannot explain an idea to a newcomer in
              ordinary words, I have not understood it yet. That is why the teaching on this
              site, in the Novice to Navigator series and in the guide to a first run
              with vibey, is written as a conversation between Professor Feynman and a
              student named Daniel. Each idea is explained twice, once the way an expert says it
              and once the way a friend would.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
              What a team gets
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Decisions written down where the next engineer will find them, with the reasons and the sources, for the same reason a RAG pipeline cites its sources</li>
              <li>One hard problem carried through to a lasting fix, with long stretches of focused time given to it</li>
              <li>Architecture settled before code, and juniors trained alongside, so the system ends up in the hands of someone who can own it</li>
              <li>Remote work from Albany, New York and Greenville, South Carolina, with a written record that carries the work across any distance</li>
              <li>Free and open-source software built in public, and an open door for a connection or a coffee</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
              The Vizius year
            </h2>
            <p>
              I spent a year as Senior Azure &amp; AI Development Engineer at{' '}
              <a
                href="https://www.vizius.com/"
                className="text-[var(--color-accent-blue)] hover:underline"
              >
                The Vizius Group
              </a>
              , a cybersecurity firm in Greenville. The year ended in August 2026. What I&apos;m
              building since is{' '}
              <Link href="/join-me" className="text-[var(--color-accent-blue)] hover:underline">
                vibey
              </Link>
              , in the open. Its first stable release came out in December 2026, and it&apos;s yours
              to try.
            </p>
            <p>
              The year was dense. I was sole architect of the firm&apos;s{' '}
              <Link href="/work/ai-governance-gateway" className="text-[var(--color-accent-blue)] hover:underline">
                AI governance gateway
              </Link>
              , which puts five model vendors behind one policy-enforced API with per-project
              cost caps, a hash-chained audit trail, and no API keys anywhere in the path, and
              then I migrated three product teams onto it. I co-led a{' '}
              <Link href="/work/enterprise-ai-payroll-processor" className="text-[var(--color-accent-blue)] hover:underline">
                20-microservice AI payroll platform
              </Link>{' '}
              (585 test modules, human approval on every phase), led a{' '}
              <Link href="/work/ai-report-generator-email-intake" className="text-[var(--color-accent-blue)] hover:underline">
                technical report generation platform
              </Link>
              , and wrote two{' '}
              <Link href="/work/identity-governance-as-code" className="text-[var(--color-accent-blue)] hover:underline">
                identity-governance-as-code control planes
              </Link>{' '}
              for a SOX-regulated enterprise, a{' '}
              <Link href="/work/multi-system-ticket-relay" className="text-[var(--color-accent-blue)] hover:underline">
                ticket relay
              </Link>{' '}
              with 653 tests and chaos-proved convergence, and a{' '}
              <Link href="/work/multi-tenant-observability-portal" className="text-[var(--color-accent-blue)] hover:underline">
                multi-tenant observability portal
              </Link>
              . Underneath all of it sat OIDC workload identity across 20 CI workflows in 9 repos,
              supply-chain scanning and keyless signing, and{' '}
              <a
                href="https://github.com/the-vibey-project/vibey/tree/develop/docs/bootstrap"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent-blue)] hover:underline"
              >
                vibey-bootstrap
              </a>
              {' '}(published then as azure-bootstrap), the shared Python platform library adopted by 17+
              of the org&apos;s repositories. Around the code came five formal architecture document
              sets, identity-governance advisory for ~5,700 workforce identities, an original
              &ldquo;Security-First Scrum&rdquo; framework with training manuals and AI-agent rulesets,
              and the firm&apos;s LinkedIn thought-leadership program end to end. Client identities
              stay out of it.
            </p>
            <p>
              On the side, unpaid: I&apos;m the volunteer architect behind{' '}
              <Link href="/work/project-excite-relay" className="text-[var(--color-accent-blue)] hover:underline">
                Project Excite
              </Link>
              , the relay that hands a seeker from an AI apologetics chatbot to a live volunteer
              without losing the thread. It was designed in three technical summaries before a
              line of code, then shipped across split PR stacks. I also designed{' '}
              <Link href="/work/apg-insight-monthly-elt" className="text-[var(--color-accent-blue)] hover:underline">
                APG Insight
              </Link>
              , a monthly pipeline that uses topic clustering and a local model to find what people
              talk about in the chat, and publishes only what ten different people stand behind. And in 2026 I wrote business plans and
              architecture documents for two SaaS concepts of my own; those stay unnamed here.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
              Before that
            </h2>
            <p>
              Immediately before Vizius came four consulting engagements in six months through my
              own LLC: a self-hosted RAG chatbot, a cloud RAG chatbot, a production
              push-notification system, and a codebase review with a refactor roadmap. Before
              that, I spent two years moving{' '}
              <Link href="/work/lima-one-microservices-suite" className="text-[var(--color-accent-blue)] hover:underline">
                Lima One Capital&apos;s integration layer from Mulesoft to NestJS microservices
              </Link>
              . Thirteen-plus years in total, starting in Albany, New York, and running through
              insurance systems, fintech, toll billing, mobile networking, and lab-equipment
              calibration before I landed on AI and Azure architecture as the work I want to do
              every day. The parts of my story that have nothing to do with software are in{' '}
              <Link href="/books" className="text-[var(--color-accent-blue)] hover:underline">
                the books I wrote
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">Timeline</h2>
            <ol className="space-y-3">
              {timeline.map((item) => (
                <li key={item.year} className="flex gap-4 items-baseline">
                  <span className="shrink-0 w-28 text-sm font-mono text-[var(--color-accent-blue)]">
                    {item.year}
                  </span>
                  <span className="text-[var(--color-text-muted)]">{item.label}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-4 text-center">
            <Link
              href="/join-me"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-accent-blue)] hover:bg-[var(--color-accent-blue-light)] font-bold rounded-lg transition-colors no-underline"
              style={{ color: '#ffffff' }}
            >
              Try vibey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
