/**
 * The single source of truth for "what Adam does".
 *
 * Six specialty groups in the order the August-2026 bio lists them, plus one
 * group for how he designs and delivers. Every pillar carries the full
 * engineering explanation and its quotable rule (rendered on /expertise and
 * fed to the RAG knowledge base) and a plain-terms line (fed to the knowledge
 * base too, so the bot can answer a beginner; it is never rendered on the pages).
 *
 * `where` lists case-study slugs from src/data/projects.ts; a test asserts
 * they all exist.
 */

import type { Dialogue } from './dialogue';

export interface Pillar {
  /** Stable anchor on /expertise (do not rename: KB URLs and homepage links use it). */
  id: string;
  title: string;
  engineer: string;
  rule: string;
  plain: string;
  /** A Feynman and Daniel conversation that teaches the idea (rendered on /expertise, fed to the knowledge base). */
  dialogue?: Dialogue;
}

export interface SpecialtyGroup {
  id: string;
  /** The bio's wording, verbatim where the bio names the group. */
  title: string;
  summary: string;
  stack: string[];
  where: string[];
  pillars: Pillar[];
}

export const specialtyGroups: SpecialtyGroup[] = [
  {
    id: 'azure-platform',
    title: 'Azure',
    summary: 'AKS, Functions, Service Bus, Bicep, Terraform, Key Vault: thirteen-plus years on Microsoft’s cloud, most recently private AKS with workload identity and no stored secrets.',
    stack: ['AKS', 'Azure Functions', 'Service Bus', 'Event Grid', 'Bicep', 'Terraform', 'Key Vault', 'App Config', 'App Insights', 'Entra ID'],
    where: ['ai-governance-gateway', 'enterprise-ai-payroll-processor', 'azure-tenant-migration', 'ai-report-generator-email-intake'],
    pillars: [
      {
        id: 'azure-cloud',
        title: 'Azure cloud',
        engineer:
          'A control-plane "*" in Actions grants no DataActions, and that gap is the most common source of production RBAC incidents. I use managed identity, store no secrets, and federate CI/CD through OIDC. The Cosmos DB partition key is an irreversible decision. Choose it wrongly and the fix is a re-platform.',
        rule: 'An Owner can manage a storage account in full and still be unable to read one blob until someone assigns a separate data-plane role. It catches even experienced engineers.',
        plain:
          'I’ve spent thirteen-plus years building on Azure and Microsoft’s cloud stack: Service Bus, Functions, Key Vault, App Config, AKS. I know which of its 250-plus built-in roles maps to the data-plane action you need.',
        dialogue: [
          { speaker: 'Feynman', line: "Here is one idea about Azure: the right to manage a thing and the right to read what is inside it are two separate permissions. Picture a building manager whose master key opens every office door. Would that key also open the locked filing cabinet inside one of the offices?" },
          { speaker: 'Daniel', line: "I would guess yes. A master key sounds like it opens everything." },
          { speaker: 'Feynman', line: "Let us test the guess. On Azure, an Owner can manage a storage account in full. What happens when that Owner tries to read one file, one blob, inside it?" },
          { speaker: 'Daniel', line: "They read it. Owner is the top role, so it covers the account and whatever sits inside." },
          { speaker: 'Feynman', line: "Here is the gap. Owner covers the management of the account, and reading a blob needs a separate data-plane role that someone assigns. Until then the cabinet stays locked. Does the key picture help?" },
          { speaker: 'Daniel', line: "It does. The master key is the Owner role, and the cabinet has its own key, the data role. So an Owner can manage a storage account in full and still be unable to read one blob." },
          { speaker: 'Feynman', line: "Two keys: one to manage, one to read the data. Give each on purpose. When a file refuses to open, which key will you check for first?" },
        ],
      },
    ],
  },
  {
    id: 'backends',
    title: 'Python and .NET backends',
    summary: 'Onion-layered services with a framework-free domain core. Python (FastAPI, Azure Functions) and C#/.NET, with TypeScript/NestJS when the platform calls for it.',
    stack: ['Python', 'FastAPI', 'C# / .NET', 'TypeScript / NestJS', 'PostgreSQL / pgvector', 'MongoDB', 'Redis'],
    where: ['multi-system-ticket-relay', 'ai-governance-gateway', 'lima-one-microservices-suite', 'policy-diff-engine'],
    pillars: [
      {
        id: 'onion-clean-layering',
        title: 'Onion / clean layering',
        engineer:
          'Hexagonal, Clean, and Onion architecture are the same idea in three vocabularies: a dependency rule pointing inward to a framework-independent domain core, with adapters at the edges. The domain has zero dependencies on API or infrastructure, with no exceptions. On the ticket relay, import-linter enforces the rule in CI.',
        rule: 'Dependencies point inward only. The moment they don’t, you have a distributed monolith wearing an architecture diagram as a costume.',
        plain:
          'I build systems where the core business logic knows nothing of the database or framework running beneath it, so swapping either one later needs no rewrite.',
        dialogue: [
          { speaker: 'Feynman', line: "Think of a kitchen. The cook follows a recipe without knowing the brand of the stove, and that is the idea: the core business logic knows nothing about the database or the framework beneath it, and every dependency points inward toward the core. What would you gain from a cook like that?" },
          { speaker: 'Daniel', line: "You could install a new stove and the cook would keep cooking." },
          { speaker: 'Feynman', line: "Good. Now say the cook gets busy and names the stove's brand in the recipe, just once, because it is convenient. What happens when the new stove arrives?" },
          { speaker: 'Daniel', line: "One mention seems small, so I would say the cook adapts and carries on." },
          { speaker: 'Feynman', line: "Follow that one mention a little further. The recipe now depends on that brand, so a new stove means rewriting the recipe, and the next shortcut makes it worse. That is why the rule has no exceptions. Where does that leave the swap?" },
          { speaker: 'Daniel', line: "The swap stays easy only while the core knows nothing about the edges. One name and the core depends on the stove. So everything points inward, every time." },
          { speaker: 'Feynman', line: "Yes: the core knows nothing about the edges, with no exceptions. On the ticket relay a check called import-linter runs in CI to hold that line. What would you want a check like that to catch?" },
        ],
      },
    ],
  },
  {
    id: 'event-driven-microservices',
    title: 'Event-driven microservices',
    summary: 'Service Bus, Event Grid, and Event Hubs used for what each is for. The Outbox pattern wherever a business change and an event must land together. A modular monolith first when a real boundary hasn’t shown up yet.',
    stack: ['Azure Service Bus', 'Event Grid', 'Event Hubs', 'gRPC', 'REST', 'KEDA', 'Outbox pattern', 'dbt', 'Snowflake'],
    where: ['enterprise-ai-payroll-processor', 'lima-one-microservices-suite', 'project-excite-relay', 'apg-insight-monthly-elt', 'enterprise-etl-integrations', 'snow-portal-job-scheduler'],
    pillars: [
      {
        id: 'microservices',
        title: 'Microservices',
        engineer:
          'Azure Service Bus (ordering, transactions, DLQ), Event Grid (reactive pub/sub), and Event Hubs (the log) work together in event-driven designs, each in its own place. Wherever a business change and an event need to land together, the Outbox pattern is mandatory, and two independent writes are never acceptable.',
        rule: 'Redundancy is architecture; resiliency is behavior. Size failover capacity for full load.',
        plain:
          'I don’t reach for microservices by default. I reach for them when a specific business boundary or compliance requirement demands independent deployment.',
        dialogue: [
          { speaker: 'Feynman', line: "Here is a rule for microservices: reach for them when a specific business boundary or compliance requirement demands independent deployment. Think of a restaurant kitchen. Would you open a separate kitchen for every dish on the menu?" },
          { speaker: 'Daniel', line: "Probably not. One kitchen is easier to run." },
          { speaker: 'Feynman', line: "What if the dessert station had to be inspected on its own schedule, under its own rules?" },
          { speaker: 'Daniel', line: "Then it makes sense to run it separately, so the inspector deals with that station alone. I suppose microservices are for when the kitchen gets big." },
          { speaker: 'Feynman', line: "Size is the gap in that answer. A big kitchen is still one kitchen until a boundary appears: a part of the business that must ship on its own, or a compliance requirement that says so. What does the dessert station have that the other dishes lack?" },
          { speaker: 'Daniel', line: "A reason tied to the business. It must be deployed on its own, and the rules say so. Size alone gives me no reason." },
          { speaker: 'Feynman', line: "Short version: reach for microservices when a business boundary or compliance requirement demands independent deployment. What boundary in a system you know would qualify?" },
        ],
      },
      {
        id: 'data-integration-pipelines',
        title: 'Data & integration pipelines',
        engineer:
          'ELT is the production default on modern warehouses. Jobs must be idempotent, so that re-running a failed job never writes twice. The dbt discipline has three layers: staging views with no joins, intermediate models as ephemeral, marts capped at 4-6 joins.',
        rule: 'Keep the watermark in an audit table in the target database as well as in any orchestrator variable. Without the table, nobody can debug it when it breaks at 2am.',
        plain:
          'I connect the systems that don’t want to talk to each other (HubSpot, SharePoint, Snowflake, Salesforce, legacy APIs) without building a fragile spaghetti of point-to-point scripts.',
        dialogue: [
          { speaker: 'Feynman', line: "Here is the idea for moving data between systems: a job should be safe to run again, and it should write down where it stopped in a place anyone can read. Picture a mail carrier who marks each house on a paper list after delivering. If the carrier falls ill and someone restarts the route, what does the list prevent?" },
          { speaker: 'Daniel', line: "Double deliveries. The new carrier skips the marked houses." },
          { speaker: 'Feynman', line: "Right. Now suppose the carrier keeps the only list in their head, and a job fails at 2am. What would you do?" },
          { speaker: 'Daniel', line: "Ask the carrier. Or run everything again, which should be fine because the data is the same." },
          { speaker: 'Feynman', line: "Look at the second answer. Running again is fine only when a second run never writes twice, and that is what idempotent means. The first answer fails when nobody can see the list, which is why the watermark lives in an audit table in the target database as well as in any orchestrator variable. Which of the two fixes guards against duplicates?" },
          { speaker: 'Daniel', line: "Idempotence guards against duplicates, since a rerun writes nothing twice. The audit table guards against guessing, since anyone can read where the job stopped and debug it at 2am." },
          { speaker: 'Feynman', line: "Two habits: a job safe to rerun, and a visible record of where it stopped. Which of your own jobs lacks one of them?" },
        ],
      },
    ],
  },
  {
    id: 'rag-llm-gateways-ai-governance',
    title: 'RAG, multi-vendor LLM gateways, AI governance',
    summary: 'One policy-enforced surface in front of Claude, GPT, Gemini, Mistral and vLLM, with per-project cost caps and a tamper-evident audit trail, and RAG that starts with the knowledge base.',
    stack: ['Claude', 'GPT', 'Gemini', 'Mistral', 'vLLM', 'Ollama', 'FAISS', 'pgvector', 'MiniSearch / BM25', 'LangChain', 'MCP', 'Azure AI Foundry'],
    where: ['ai-governance-gateway', 'self-hosted-rag-chatbot', 'cloud-rag-chatbot-gemini', 'chat-with-your-data-kubernetes', 'ai-report-generator-email-intake'],
    pillars: [
      {
        id: 'ai-ml',
        title: 'AI & ML',
        engineer:
          'AI ⊃ ML ⊃ DL ⊃ transformers/LLMs is a nested hierarchy, and the first question before choosing a vendor or a model is where your use case sits in it. Build in this order: prompting, then RAG, then fine-tuning. Each step adds cost, and most problems never need the third.',
        rule: 'The word "AI" in a vendor pitch tells you nothing about which level of that hierarchy is involved.',
        plain:
          'I help you tell a real AI opportunity from a vendor pitch. Most of what gets sold as "AI" is a decision tree with better marketing.',
        dialogue: [
          { speaker: 'Feynman', line: "When a vendor says “AI”, ask which level they mean. The levels nest like Russian dolls: AI holds machine learning, which holds deep learning, which holds the transformers and large language models inside. Which doll does your problem need?" },
          { speaker: 'Daniel', line: "The innermost doll, the large language model, since it sounds newest." },
          { speaker: 'Feynman', line: "Sounding newest gives no reason to choose it, and I do not know yet what your problem needs. Try this instead: why would the word “AI” in a pitch help you pick a doll?" },
          { speaker: 'Daniel', line: "Because it tells me they use the latest doll, deep learning or a language model." },
          { speaker: 'Feynman', line: "The word names the outer doll, which holds all the others, so it tells you nothing about which one is inside. Much of what gets sold as AI is a decision tree with better marketing. The first question is where your use case sits in the nesting. What would you do after that?" },
          { speaker: 'Daniel', line: "I would build in order: prompting first, then RAG, then fine-tuning, since each step adds cost and most problems never need the third." },
          { speaker: 'Feynman', line: "Short version: ask which level before you choose, and climb one step at a time. What would you ask the next vendor who says “AI”?" },
        ],
      },
      {
        id: 'rag-chat-systems',
        title: 'RAG chat systems',
        engineer:
          'RAG turns a closed-book exam into an open-book one: retrieval, indexing, and generation, each of which can fail independently. Parent-child chunking, contextual retrieval, and hybrid search close most of the gap before the model is ever touched. The "Ask about Adam" bot on this site is a small worked example: BM25 retrieval, a per-request system prompt, and a spend cap.',
        rule: 'The AI is a commodity. The knowledge base is the only proprietary part of the stack.',
        plain:
          'A chatbot with a 35% resolution rate and one with an 85% resolution rate are almost never running different AI models. They run on different data.',
        dialogue: [
          { speaker: 'Feynman', line: "Retrieval-augmented generation, or RAG, turns a closed-book exam into an open-book one: before the model answers, the system looks up the relevant pages and hands them over. Picture a student allowed to bring a binder. What decides how well that student does?" },
          { speaker: 'Daniel', line: "How capable the student is, I would think. A better model gives a better answer." },
          { speaker: 'Feynman', line: "Let us test that with two chatbots, one resolving 35% of questions and one resolving 85%. Do you expect them to run different AI models?" },
          { speaker: 'Daniel', line: "Yes. The 85% one must have the better model." },
          { speaker: 'Feynman', line: "Almost never. They run on different data. Same student, different binder: one has the right pages and the other has gaps. The AI is a commodity you can buy, and the knowledge base is the only proprietary part of the stack. Where would you spend your effort?" },
          { speaker: 'Daniel', line: "On the binder. I would make the knowledge base accurate and well organized, because anyone can buy the same model." },
          { speaker: 'Feynman', line: "Short version: the model is bought, the knowledge base is built, and the answers follow the knowledge base. Whose binder would you check first when a chatbot answers badly?" },
        ],
      },
      {
        id: 'agents-automation',
        title: 'Agents & automation',
        engineer:
          'Hard iteration caps, token/time budgets per run, explicit completion criteria, and human-in-the-loop checkpoints are mandatory production controls. Model Context Protocol (MCP) is becoming the standard way agents reach tools and data. I design for it, and the governance gateway ships an authenticated MCP transport.',
        rule: 'Single-agent architectures handle roughly 80% of real cases. Multi-agent adds cost and non-determinism most problems don’t need.',
        plain:
          'The hard part of an AI agent is the guardrails: the limits that stop it from running away with your Azure bill or doing something you didn’t ask for.',
        dialogue: [
          { speaker: 'Feynman', line: "The hard part of an AI agent is the guardrails. Think of a delivery driver you send out with a company card: you set a spending limit, a route, a time to be back, and a person to call before anything big. What happens with none of those?" },
          { speaker: 'Daniel', line: "The driver might wander off and spend a lot, since nobody said stop." },
          { speaker: 'Feynman', line: "Right. An agent works the same way. Which limit would you set first?" },
          { speaker: 'Daniel', line: "A budget, since cost is what worries me. The agent can run as long as it stays within budget." },
          { speaker: 'Feynman', line: "A token and time budget per run helps, and it needs partners: a hard cap on iterations, explicit completion criteria, and human checkpoints. These are mandatory production controls. Which of them stops a loop that keeps running inside the budget?" },
          { speaker: 'Daniel', line: "The cap on iterations. And the checkpoint is where a person says yes before the agent does something I did not ask for." },
          { speaker: 'Feynman', line: "Short version: limits, a clear finish line, and a person at the big gates. Which gate would you place first in an agent you build?" },
        ],
      },
    ],
  },
  {
    id: 'kubernetes-gitops-devsecops',
    title: 'Kubernetes, Helm, GitOps, secretless DevSecOps',
    summary: 'Private AKS delivered through GitOps, with OIDC workload identity in place of stored credentials and supply-chain scanning, SBOMs, and keyless signing in every CI workflow.',
    stack: ['Kubernetes', 'Helm', 'GitOps', 'OIDC workload identity', 'GitHub Actions', 'SAST / SCA / IaC scanning', 'SBOM', 'Cosign', 'Kyverno / OPA', 'Docker'],
    where: ['chat-with-your-data-kubernetes', 'identity-governance-as-code', 'enterprise-ai-payroll-processor', 'ai-governance-gateway'],
    pillars: [
      {
        id: 'secretless-devsecops',
        title: 'Secretless DevSecOps',
        engineer:
          'Federated workload identity for services and interactive sign-in for humans leave no API key to leak, rotate, or over-scope. Across the Vizius platforms that meant OIDC federation across 20 CI workflows in 9 repositories, with SAST, SCA, IaC scanning, secret detection, SBOM generation, Cosign keyless signing, and Kyverno/OPA admission policies on the cluster. Security self-reviews also closed an auth bypass, a path traversal, an SSRF, a timing-unsafe comparison, an injection flaw, and an over-scoped CI credential before anyone else found them.',
        rule: 'No credentials anywhere in the path. If a service can be given an identity instead of a secret, it gets an identity.',
        plain:
          'The systems I ship carry no passwords. Every service proves who it is, with no key that could be copied, and the pipeline that builds it checks its own supply chain on every change.',
        dialogue: [
          { speaker: 'Feynman', line: "Here is one idea: give a service an identity in place of a secret. Think of a club with a guest list at the door. A guard who knows your face needs no password that you could lose, while a password on a card can be copied. Which is easier to leak?" },
          { speaker: 'Daniel', line: "The card, since anyone who finds it can use it." },
          { speaker: 'Feynman', line: "Yes. A service key works like that card: it can leak, someone has to rotate it, and it can be over-scoped. What would the face at the door look like for a piece of software?" },
          { speaker: 'Daniel', line: "A long password, stored in a locked vault." },
          { speaker: 'Feynman', line: "That keeps the card and guards it, so the card still exists to be copied. Federated workload identity lets the service prove who it is with nothing to copy, and humans sign in interactively. Then no API key is left to leak, rotate, or over-scope. Where does that leave the vault?" },
          { speaker: 'Daniel', line: "With nothing to guard. If a service can be given an identity, it gets an identity, and no credentials sit anywhere in the path." },
          { speaker: 'Feynman', line: "Short version: services prove who they are and carry no passwords. Which service of yours still holds a key you could remove?" },
        ],
      },
    ],
  },
  {
    id: 'identity-governance',
    title: 'Identity governance',
    summary: 'Okta IGA, Entra ID, SAML/OIDC: governance declared in Git and continuously reconciled, with a human in front of anything destructive; advisory for a SOX-regulated enterprise with ~5,700 workforce identities.',
    stack: ['Okta IGA', 'Entra ID', 'SAML 2.0', 'OIDC', 'kopf operators', 'GxP-classified specifications', 'SOX-to-IAM risk mapping'],
    where: ['identity-governance-as-code', 'ai-report-generator-email-intake'],
    pillars: [
      {
        id: 'identity-governance-as-code',
        title: 'Identity governance as code',
        engineer:
          'Two independent control planes reconcile tenant identity-governance state from Git. One is a kopf Kubernetes operator with fully secretless multi-tenant auth and LLM-drafted pull requests. The other is an IdP governance platform managing 40 resource kinds through six addressing patterns, with human-gated destructive drift and point-in-time reversion. Alongside the code sit a platform decision report, an API/SDK/MCP coverage assessment across eight identity platforms, GxP-classified functional specifications, and a SOX-to-IAM risk mapping.',
        rule: 'Declared in Git, continuously reconciled. Destructive drift requires a human.',
        plain:
          'Who has access to what should be written down, versioned, and checked automatically. When the system wants to take access away, a person approves it first.',
        dialogue: [
          { speaker: 'Feynman', line: "Here is the idea: who has access to what should be written down in a versioned file, and a system should keep checking that reality matches the file. Think of a seating chart for a dinner that someone re-reads every hour. If a chair has been moved, what does the re-reader do?" },
          { speaker: 'Daniel', line: "Moves it back to match the chart." },
          { speaker: 'Feynman', line: "Yes, and that is reconciling. Now say the chart gives Maria no seat, yet she is sitting at the table. What should the re-reader do?" },
          { speaker: 'Daniel', line: "Remove her, since the chart is the truth." },
          { speaker: 'Feynman', line: "Hold on. Removing access is destructive, so when the system wants to take access away, a person approves it first. The chart stays the source of truth, and the human sits at that one gate. What kind of change needs the person?" },
          { speaker: 'Daniel', line: "The destructive ones, like removing someone. The chart is declared in Git, the system checks it continuously, and a person says yes before anything is taken away." },
          { speaker: 'Feynman', line: "Short version: written in Git, checked all the time, and a person approves before access is removed. What would you want that person to see before saying yes?" },
        ],
      },
    ],
  },
  {
    id: 'how-i-design',
    title: 'How I design and deliver',
    summary: 'Architecture before code. Juniors trained in parallel. Handoffs that hold. The decisions that cost the most get made before anyone opens an editor, and they get written down.',
    stack: ['Cynefin', 'Event Storming', 'Example Mapping', 'STRIDE threat modeling', 'Security-First Scrum', 'Certified ScrumMaster', 'Jira', 'Architecture document sets'],
    where: ['enterprise-ai-payroll-processor', 'policy-diff-engine', 'chosen-people-answers-architecture', 'project-excite-relay'],
    pillars: [
      {
        id: 'software-architecture',
        title: 'Software architecture',
        engineer:
          'Start with a modular monolith. Roughly 80% of microservices’ benefits come from logical boundaries, and the infrastructure cost of microservices runs 3.75-6x higher. Split along business boundaries.',
        rule: 'A dedicated "release coordination manager" role is the tell-tale sign of a distributed monolith.',
        plain:
          'Every architecture decision is a trade-off. If you think you’ve found one that isn’t, you haven’t found the trade-off yet. I’ll help you find it before it costs you six months.',
        dialogue: [
          { speaker: 'Feynman', line: "Start with one house that has well-marked rooms, a modular monolith, and add separate buildings only when you must. Think of a family home: kitchen and bedrooms are separate spaces with doors, under one roof. Why might that cost less than building a cottage for every room?" },
          { speaker: 'Daniel', line: "One roof, one set of pipes, one bill." },
          { speaker: 'Feynman', line: "Yes. The infrastructure cost of microservices runs about 3.75 to 6 times higher. And what do you suppose you give up by keeping one roof?" },
          { speaker: 'Daniel', line: "Independence. I assume a team can change its own building without asking anyone, so microservices must be better for teams." },
          { speaker: 'Feynman', line: "Here is the missing piece: roughly 80% of the benefit of microservices comes from logical boundaries, which the marked rooms already give you. You split into separate buildings along business boundaries. A dedicated release coordination manager is the tell-tale sign that you built cottages and kept the plumbing shared, a distributed monolith. What would you draw first?" },
          { speaker: 'Daniel', line: "The rooms, along business lines. Separate buildings come later, when a business boundary asks for them. Every choice trades something, so I write down what this one costs." },
          { speaker: 'Feynman', line: "Short version: marked rooms first, separate buildings along business lines later. What are the rooms in a system you know?" },
        ],
      },
      {
        id: 'process-engineering',
        title: 'Process engineering',
        engineer:
          'Cynefin for method selection: the most damaging error is to treat a Complex problem as merely Complicated and over-plan the unknowable. Structured interviews are the highest-yield requirements technique. Event Storming and Example Mapping surface bounded contexts before a line of code is written.',
        rule: 'No single methodology wins. Context-fit and execution discipline win.',
        plain:
          'Most expensive project mistakes are scope decisions made before the technical work begins, or never made at all.',
        dialogue: [
          { speaker: 'Feynman', line: "Choose the method by the kind of problem. Cynefin is a way of sorting problems, and two of its boxes matter here: Complicated and Complex. Fixing a watch is Complicated, because an expert can study it and plan every step. Where would you put growing a garden in a climate nobody has gardened in?" },
          { speaker: 'Daniel', line: "Complicated too. Study the soil and plan the beds." },
          { speaker: 'Feynman', line: "Plan the beds, sure. What do you know about how the plants will behave in that climate?" },
          { speaker: 'Daniel', line: "Nothing yet. I would plant a few things and watch, then adjust." },
          { speaker: 'Feynman', line: "A little planning still helps. The most damaging error is over-planning the unknowable, which means treating a Complex problem as merely Complicated. The watch asks for analysis, and the garden asks for less planning up front. I do not know which box your project is in. Do you?" },
          { speaker: 'Daniel', line: "So the first job is to sort the problem. Complicated gets analysis and a plan, and Complex gets less up-front planning. No single method wins: context-fit and execution discipline win." },
          { speaker: 'Feynman', line: "Short version: sort the problem first, then pick the method that fits it. Which of your problems has been planned beyond what anyone could know?" },
        ],
      },
      {
        id: 'scrum-agile',
        title: 'Scrum & Agile',
        engineer:
          'Certified ScrumMaster. Threat modeling belongs in backlog refinement as a 5-10 minute STRIDE pass. Retrospective action items get a single named owner and become backlog tickets, or they die, because most retros fail when nobody follows through. The Security-First Scrum framework, its two training manuals, and its AI-agent rulesets came out of running this for real.',
        rule: 'Psychological safety is a security control. Teams without it hide their vulnerabilities and report none.',
        plain:
          'I run Security-First Scrum: secure, working, tested, clean code, in that order, and I give up none of the four for speed.',
        dialogue: [
          { speaker: 'Feynman', line: "Security-First Scrum puts four qualities in an order: secure, working, tested, clean code. Think of a bridge: first it must be safe to stand on, then it must carry traffic, then someone inspects it, then it gets painted. If a deadline squeezes you, what happens to the paint?" },
          { speaker: 'Daniel', line: "Skip it. Paint never held up a bridge." },
          { speaker: 'Feynman', line: "Fair. And if the deadline squeezes harder, do you skip the inspection too?" },
          { speaker: 'Daniel', line: "Maybe, if the bridge seems to carry traffic. The order tells me what to drop first, working down from clean." },
          { speaker: 'Feynman', line: "Part of that holds. The order says what comes first when two of the four compete. In Security-First Scrum none of the four is given up for speed, so the inspection stays and so does the paint. What does the order change on a hard day?" },
          { speaker: 'Daniel', line: "It tells me which one gets my attention first, and none of them gets given up. Secure, working, tested, clean, in that order, all four." },
          { speaker: 'Feynman', line: "Short version: four qualities, one order, none given up for speed. Which of the four does your team quietly drop first?" },
        ],
      },
    ],
  },
];

/** The six specialties the bio lists, in its order: everything except the design/delivery group. */
export const specialties = specialtyGroups.filter((g) => g.id !== 'how-i-design');

export function allPillars(groups: SpecialtyGroup[] = specialtyGroups): Pillar[] {
  return groups.flatMap((g) => g.pillars);
}

/** Deduplicated stack, in first-seen order, for the stack strip. */
export function fullStack(groups: SpecialtyGroup[] = specialtyGroups): string[] {
  return Array.from(new Set(groups.flatMap((g) => g.stack)));
}
