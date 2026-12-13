/**
 * Learn with Adam: the course site built from Adam's books and code, at its own
 * address. One source for everything this site says about it: the homepage
 * section, the Writing hub card, the Books and Essays notes, the footer, the
 * site directory, the chat bot's knowledge base (learnChunks() in
 * kb-sources.ts) and public/llms.txt, so none of them can drift.
 *
 * What is checkable here comes from the Learn site itself: the course list and
 * the first chapter of every course being free, from its home page; the
 * graded-course shape (a syllabus, a quiz each week, a final assessment, a
 * course grade and a certificate anyone can check), from its pricing page.
 * The site states no lesson, chapter or essay count, because those grow as the
 * courses do, and no price: the rule in AGENTS.md applies to this copy too.
 *
 * The engine under it is Arcadia, a separate MIT project listed with the other
 * open-source work in src/data/open-source.ts.
 */
export const LEARN_URL = 'https://learnwithadam.matthewsteinberger.com';

export const LEARN = {
  name: 'Learn with Adam',
  url: LEARN_URL,
  tagline: 'Short courses from the books and the code',
  summary:
    'Five-minute lessons drawn from my books and my software. Read them, flip through the slides, or listen to the narration, and watch your trail fill in as you go. The first chapter of every course is free, with no account needed.',
  graded:
    'Each graded course has a syllabus with real hours, a quiz every week, a final assessment and a course grade, and ends in a certificate anyone can check.',
  access: 'The first chapter of every course is free. A Pro plan opens every lesson; the plans and their terms are on the Learn site.',
  cta: 'Start a free chapter',
} as const;

export type CourseKind = 'Book study' | 'Essay track' | 'Build-along';

export interface LearnCourse {
  slug: string;
  title: string;
  kind: CourseKind;
  /** One plain sentence on what the course is built from. */
  source: string;
}

export interface LearnGroup {
  id: 'faith-and-culture' | 'faith-and-technology' | 'code-and-ai';
  title: string;
  blurb: string;
  courses: LearnCourse[];
}

/** The courses, grouped the way the Learn home page groups them. */
export const learnGroups: LearnGroup[] = [
  {
    id: 'faith-and-culture',
    title: 'Faith and culture',
    blurb: 'Book studies on theology, apologetics and life, each one a winding map of short lessons.',
    courses: [
      { slug: 'encountering-messiah', title: 'Encountering Messiah', kind: 'Book study', source: 'Built from my book of the same name.' },
      { slug: 'engineering-influence', title: 'Engineering Influence', kind: 'Book study', source: 'Built from my book of the same name.' },
      { slug: 'the-autistic-gospel', title: 'The Autistic Gospel', kind: 'Book study', source: 'Built from my book of the same name.' },
    ],
  },
  {
    id: 'faith-and-technology',
    title: 'Faith and technology',
    blurb: 'Where the two wings meet: essays on faith, autism, science and software.',
    courses: [
      { slug: 'faith-and-technology', title: 'Faith & Technology', kind: 'Essay track', source: 'The essays on this site, arranged by theme and free to read.' },
    ],
  },
  {
    id: 'code-and-ai',
    title: 'Code and AI',
    blurb: 'Build-alongs from real projects: AI agent orchestration and publishing pipelines, with code you run.',
    courses: [
      { slug: 'orchestrating-ai-coding-agents', title: 'Orchestrating AI Coding Agents', kind: 'Build-along', source: 'Built from the vibey paper, the decisions behind it and its hands-on guides.' },
      { slug: 'self-publishing-with-ai', title: 'Self-Publishing with AI: Idea to KDP', kind: 'Build-along', source: 'Built from the engineering-influence documentation.' },
    ],
  },
];

export const learnCourses: LearnCourse[] = learnGroups.flatMap((group) => group.courses);

export const courseUrl = (course: LearnCourse): string => `${LEARN_URL}/courses/${course.slug}`;

/** "Encountering Messiah, Engineering Influence, …, and Self-Publishing with AI: Idea to KDP": for prose that names the courses. */
export function courseTitleList(courses: LearnCourse[] = learnCourses): string {
  const titles = courses.map((c) => c.title);
  return `${titles.slice(0, -1).join(', ')}, and ${titles[titles.length - 1]}`;
}

/** The one-line description the Writing hub and the site directory share. */
export const LEARN_BLURB =
  'Short courses built from my books and my code: book studies, the essays on this site as a track, and build-alongs on AI agents and self-publishing. The first chapter of every course is free.';
