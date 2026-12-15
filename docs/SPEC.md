# Portfolio Site Spec — hellomc.github.io (Michelle Adea)

Updated Dec 15, 2026 · Michelle Adea

## 1. Purpose, goals and non-goals

The site replaces hellomc.github.io with a single-page React portfolio that presents Michelle Adea as an AI engineer who ships production agentic systems, and that acts as her source of truth for resume content outside LinkedIn. Anything not found in her resume is marked `<TBF by MC>` (To Be Filled by Michelle).

**Goals**

- **G1 · 30-second read.** A visitor learns who she is, what she builds, her headline result (2+ hours of document review cut to under 60 seconds) and how to reach her without scrolling past the first screen.
- **G2 · Personable.** The page sounds like a person, not a resume: a short bio, a "beyond the resume" block and one interactive walkthrough of the document pipeline she built.
- **G3 · One source of truth.** All copy lives in typed JSON files. The page and the downloadable resume are derived from the same facts.
- **G4 · Zero-friction hosting.** Every push to `main` builds and deploys to https://hellomc.github.io through GitHub Actions.

**Non-goals for v1**

- No backend, database, login, CMS or contact-form service.
- No blog.
- No client names, client data or screenshots that could identify the brokerage.
- No third-party trackers.

## 2. Audience and positioning

The site leads with one identity, **AI Engineer**, and backs it with her work across AI and LLM engineering, AI software integration, and DevOps and security.

| Audience                             | What they need in under a minute               | Where the page answers it                 |
| ------------------------------------ | ---------------------------------------------- | ----------------------------------------- |
| Recruiters and hiring managers       | Role fit, headline result, resume PDF, contact | Hero, impact stats, Resume                |
| Engineers and peers                  | Real systems, stack, how decisions were made   | Projects, case study, Skills              |
| Small-business and freelance clients | Proof she can scope vague problems and ship    | Featured case study, Experience           |
| Security and AI-governance contacts  | Guardrails, PII handling, risk thinking        | Security work, Mileva and DEF CON entries |

**Positioning statement (draft from the resume).** AI engineer with an MS in Computer Science (Machine Learning) from Georgia Tech and AWS certifications, specializing in production agentic workflows and full-stack delivery. She turns loosely defined business problems into deployed systems.

Tone: first person, plain words, specific numbers. Personal voice and "beyond the resume" details come from Michelle.

## 3. Resume content rules

The site and the resume share one set of facts, with a few details kept off the public page. The right-hand column is the rule for each item.

| Item | Site rule |
| --- | --- |
| Headline | "AI Engineer" as the main headline |
| Freelance title | AI / Software Engineer (Freelance) |
| Acumen, LLC (Nov 2015 to Mar 2017) | Include, shown last in the timeline, with a Burlingame, CA tag |
| Georgia Tech TA title | Graduate Teaching Assistant (Instructional Associate) |
| Mileva case study | IoT robot vacuum |
| NLP translation, DEF CON 31 to 33, WiCyS x SANS | Include all of them |
| Degree dates | Show MS 2020 to Aug 2024, Palomar 2018 to 2019, BS Jun 2015 |
| Code Ninjas (Apr 2019 to Dec 2019) | Include, shown after Correlation One, with a "Rancho Bernardo, CA" place tag. A short career-change entry covers Mar 2017 to 2018 (site only) |
| Independent Security Researcher (Aug 2023 to Present) | Include, shown after Mileva, with no place tag, since the work was part remote and part in person. The DEF CON project card and WiCyS x SANS credential stay as separate entries |

**Rules**

- **Neutral file name.** Publish the resume PDF as `Michelle-Adea-Resume.pdf`, not under an employer name.
- **Client anonymity.** Neither the resume nor the site names the brokerage.

## 4. Content model

All copy lives in `src/content/*.json`, typed by the schema below. Wording comes from the resume. Any field the resume does not supply holds the literal string `<TBF by MC>`, and the production build fails while one remains (see section 9).

```ts
type Topic = "agents" | "mlops-cloud" | "security" | "nlp-ml" | "data";

interface Profile { name: string; headline: string; subtitle: string;
  email: string; linkedin: string; github?: string;
  photo?: string; bioShort: string; bioLong: string; beyondResume: string[]; openTo: string; }

interface Role { id: string; title: string; org: string; place?: string;
  start: string; end: string | "present";            // "YYYY-MM"
  bullets: { text: string; skills: string[] }[]; }

interface Project { id: string; title: string; tagline: string; topics: Topic[];
  stack: string[]; problem: string; approach: string; result: string;
  links: { label: string; url: string }[]; media?: string[]; featured: boolean; }

interface SkillGroup { id: string; label: string; skills: string[]; }
interface Credential { id: string; name: string; issuer: string; date: string; url?: string; }
```

### 4.1 Profile

| Field | Value |
| --- | --- |
| Name | Michelle Adea |
| Headline | AI Engineer |
| Hero subtitle | Production agentic workflows and full-stack delivery |
| Email | michellecodesaway@gmail.com |
| LinkedIn | linkedin.com/in/michelleadea |
| GitHub | [github.com/hellomc](https://github.com/hellomc) |
| Photo | `headshot.webp`, 1200 by 1200 px, square crop, metadata stripped. Alt text: "Michelle Adea smiling, with shoulder-length dark hair and glasses, in front of a teal geometric wallpaper" |
| Short bio | AI engineer with an MS in Computer Science (Machine Learning) from Georgia Tech and AWS certifications, specializing in production agentic workflows and full-stack delivery. I turn loosely defined business problems into deployed systems. |
| Long bio for About | I started in cognitive science, then moved into machine learning because I was curious how computers find patterns in big data. Now I take abstract requirements and turn them into features people can use. When a problem gets hard, I keep digging until I understand what's really going on. |
| Beyond the resume | Crocheting Woobles. Reading fiction. |
| Open to | Full-time and contract roles as a Software Engineer or AI Engineer. |
| Site tagline | I build AI workflows, and I think hard about how they fail. |
| Logo mark | Monogram "MA" |

### 4.2 Impact stats for the hero

| Stat | Label |
| --- | --- |
| 2+ hours to under 60 seconds | Document review per real estate transaction |
| MS, Georgia Tech | Computer Science (Machine Learning) |
| 2 AWS certifications | Solutions Architect Associate and Cloud Practitioner |
| 130+ students | Technical feedback as a TA, Knowledge-Based AI |

The hero shows the first four stats. The AWS certifications appear under Skills and credentials.

### 4.3 Experience

Shown newest first. Each role carries a small place tag beside the organization: "Remote" for the freelance, Mileva, Georgia Tech and Correlation One roles, and "Burlingame, CA" for Acumen and "Rancho Bernardo, CA" for Code Ninjas. Palomar and Independent Security Researcher show no place tag, because that work was part remote and part in person. No home location is shown. Exact month-level end dates appear only where a resume gives them.

**AI / Software Engineer (Freelance), Independent. Aug 2024 to present.** Place tag: Remote. The client stays unnamed.

- Architected and shipped an agentic document pipeline for a real estate brokerage: a webhook-triggered workflow calls an LLM API through REST endpoints to extract and evaluate transaction records and return plain-language summaries in under 60 seconds, replacing 2+ hours of manual review per transaction.
- Built the production web application from requirements through launch: responsive React front end, PostgreSQL data layer and REST APIs.
- Designed input and output guardrails that block PII exposure in LLM calls, meeting the client's data-privacy requirements for financial and transaction documents.
- Scoped the product directly with brokerage ownership, turning an ambiguous operational bottleneck into prioritized production deliverables with no intermediate PM or written spec.

**AI Security Fellow, Mileva Security Labs. May 2026 to Jul 2026.**

- Selected for a competitive fellowship building applied AI security expertise for consulting and client training engagements.
- Assessed AI data-lifecycle risks in an IoT robot vacuum case study, mapping where bias, data poisoning and data leakage can enter and which defense-in-depth controls belong at each stage of training and deployment.

**Independent Security Researcher, Self-employed. Aug 2023 to Present.**

- Completed hands-on security labs across web, network and system-level threat domains as a WiCyS x SANS Security Training Scholar (Tiers 1 and 2), applying hypothesis-driven approaches to ambiguous security problems.
- Examined AI security risks, including prompt injection and data poisoning, as a WISP Hacker Summer Camp Scholar for Black Hat USA.
- Competed in CTF-style cryptography and adversarial security challenges over three years at DEF CON, as shown on the DEF CON project card.
- Member of the Align community (align-sec.org), focused on AI security research.

**Graduate Teaching Assistant (Instructional Associate), Knowledge-Based AI, Georgia Institute of Technology. Aug 2022 to present.**

- Evaluated AI agent assignments and gave clear technical feedback to 130+ graduate students.
- Rewrote assignment prompts and instructions, building a reusable prompt and template library that reduced student errors by 15% and grading time by 20%.

**Data Science Fellow, Data Science For All / Correlation One. Jun 2022 to Aug 2022.**

- Earned the Most Distinguished Project honor for ingesting Chicago Transit Authority API data and applying PCA, t-SNE and regression modeling in Python to relate subway maintenance schedules to surface traffic congestion.
- Ran exploratory data analysis, SQL extraction and statistical hypothesis testing to produce actionable municipal operational recommendations.

**Code Instructor, Code Ninjas. Apr 2019 to Dec 2019.**

- Taught coding fundamentals using Scratch and JavaScript to students ages 7 to 14.
- Led interactive 30-minute game-building sessions for potential customers.
- Provided personalized feedback and progress updates to students and parents.

**Career change into computer science. Mar 2017 to 2019.** Site only, not on the resume.

Figured out a career change, then studied computer science at Palomar Community College (2018 to 2019): Discrete Mathematics, C++ and Object-Oriented Programming, Data Structures and Algorithms.

**Technical Information Coordinator, Acumen, LLC. Nov 2015 to Mar 2017.**

- Coordinated across software developers, QA testers, system administrators and security teams.
- Produced user stories, workflows, interface prototypes and support documentation using Agile methods in a FISMA- and HIPAA-compliant environment.

### 4.4 Projects

Five project cards. Card 1 is featured and opens a full case study; the rest use the same problem, approach, result layout in shorter form.

| # | Project | Topics | Stack | Facts from the resume | Card notes |
| --- | --- | --- | --- | --- | --- |
| 1 | AI document pipeline for a real estate brokerage (featured) | agents, security | LLM API, workflow engine, React, PostgreSQL, REST, webhooks | Under 60 seconds replaces 2+ hours of manual review per transaction. PII guardrails on LLM calls. Scoped directly with the owners. | The client stays unnamed and there are no screens. Constraints, architecture diagram and lessons learned show a "To be updated soon" tag. |
| 2 | MLOps pipeline, NYC taxi trip duration | mlops-cloud, nlp-ml | AWS (EC2, RDS, S3), Docker, MLflow, CI/CD, XGBoost, Random Forest | End-to-end pipeline with containerized, reproducible training and deployment. XGBoost benchmarked against Random Forest for higher accuracy and faster training. | Repo is [mlops-zoomcamp-2025, 02-experiment-tracking](https://github.com/hellomc/mlops-zoomcamp-2025/tree/main/02-experiment-tracking). No accuracy or training-time figures supplied, so the card states the XGBoost result without numbers. No diagram. No README or repo root exists, so the card calls it the experiment-tracking module and claims no AWS or CI/CD evidence from the link. |
| 3 | NLP translation, English to German | nlp-ml | PyTorch | Sequence-to-sequence and transformer models evaluated. About 23 perplexity. The transformer predicted more accurate complete sequences. | Code stays private for academic integrity. The card has no repo link and says "Coursework, code not public" in one line. No dataset needed. |
| 4 | Security research and competitions, DEF CON 31 to 33 | security | Python, machine learning | Attended DEF CON three years running. Competed in CTF challenges in cryptography and adversarial security, used Python and machine learning to detect malicious network traffic, and explored AI-enabled attacks such as vishing and LLM prompt failures. | Attendee and CTF competitor, three years. No results or write-ups to show, so the card has no link. |
| 5 | Chicago transit capstone | data | Python, SQL, PCA, t-SNE, regression | Most Distinguished Project. Tested whether subway station closures add surface traffic congestion using Chicago Transit Authority road-speed and ridership data. Regression showed no clear relationships, so the team moved to PCA, t-SNE and clustering, which pointed to a link near the O'Hare closure. | [YouTube presentation](https://youtu.be/Lf67M0k__Vg) plus the team poster, "Impact of Subway Maintenance on Surface Traffic Congestion" (DS4A Women, Team 6, Chicago CTA open data). Regression was tried first and dropped, and the card says so. Honor: Most Distinguished Project. The badge image, cropped to the badge only with no teammate names, shows on the card. |

**Featured case study layout (card 1).** Problem, constraints, approach, architecture, guardrails, result, what I would do next. The resume supplies problem, approach, guardrails and result. Constraints, architecture diagram and lessons use the `<SOON>` token until supplied.

### 4.5 Skills

| Group | Skills |
| --- | --- |
| Generative AI and agentic workflows | LLM API integration, prompt engineering, agent orchestration, Claude Code |
| Backend and integration | Python, SQL, REST API design and integration, webhooks, PostgreSQL |
| Cloud, CI/CD and MLOps | AWS (EC2, RDS, S3), Docker, CI/CD, MLflow, Git and GitHub, reproducible workflows |
| NLP and machine learning | PyTorch, transformer and sequence-to-sequence models, regression, PCA and t-SNE, XGBoost, Random Forest |
| AI security and data privacy | Input and output guardrails, PII redaction, AI data-lifecycle risk assessment, malicious network traffic detection, cryptography CTF challenges |
| Frontend | React, JavaScript, HTML and CSS |
| Requirements and delivery | Requirements gathering, user stories, workflows, technical documentation, Agile, cross-functional collaboration |

Skills show as a flat list with no proficiency labels, kept in the category groups above. A muted "To be updated soon" note sits beside the Skills heading until the list is final.

### 4.6 Education and credentials

| Item | Issuer | Date | Verification link |
| --- | --- | --- | --- |
| MS, Computer Science (Machine Learning) | Georgia Institute of Technology | 2020 to Aug 2024 | Not applicable |
| Computer science coursework: Discrete Mathematics, C++ and Object-Oriented Programming, Data Structures and Algorithms | Palomar Community College | 2018 to 2019 | Not applicable |
| BS, Cognitive Science (Neuroscience) | University of California, San Diego | Jun 2015 | Not applicable |
| AWS Certified Solutions Architect, Associate | Amazon Web Services | Apr 2025 | [Credly badge](https://www.credly.com/badges/7dae487d-00d6-4fab-ba06-948001365499/public_url) |
| AWS Certified Cloud Practitioner | Amazon Web Services | Sep 2024 | [Credly badge](https://www.credly.com/badges/201e494b-2084-4ed7-806d-9f78ba718bf0/public_url) |
| WiCyS x SANS Security Training Scholar, Tiers 1 and 2 | WiCyS and SANS | Nov 2025 | No public link. Show the Tier 1 and Tier 2 badge images instead. |

### 4.7 Files and media

| File | Purpose | Status |
| --- | --- | --- |
| `Michelle-Adea-Resume.pdf` | Single resume download | General AI / Software Engineer resume, 2 pages, black text only, with no phone number or home address. Copy it into public/resume/. |
| `headshot.webp` | About section and social card | 1200 by 1200 px WebP, about 100 KB. Alt text lives in the profile content file. |
| `og-image.png` (1200 by 630) | Link preview | Done. 1200 by 630 PNG, about 250 KB: name, title line and headshot on Forest Green. Copy it into public/. |
| Project screenshots and diagrams | Project detail views | None for v1 |
| wicys-sans-tier1.webp, wicys-sans-tier2.webp | Credentials list | Supplied. 400 by 400 px WebP, self-hosted. |
| capstone-poster.pdf, capstone-poster.webp | Capstone project card and dialog | Supplied as PDF. Preview image still to be made. Teammate names on the poster need approval before it ships. |
| ds4a-most-distinguished-project.webp | Most Distinguished Project badge on the capstone card, 332 by 332 px, round crop, no names | Done. Alt text: Data Science for All Most Distinguished Project badge |
| aws-saa.webp, aws-ccp.webp | Credentials list (optional) | Download from Credly and self-host. Without them the list shows text links only. |

## 5. Functional requirements

P0 ships at launch, P1 ships if time allows before launch, P2 follows after launch. Each requirement is testable: Claude writes the test from the acceptance criteria.

| ID | Pri | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-01 | P0 | **Hero.** A recruiter sees name, headline, a one-line value statement, three to four impact stats and three actions: Download resume, Contact, View projects. The portrait has alt text. A missing photo falls back to the monogram. | At 1280 by 720 and 390 by 844, name, headline, one stat and the primary action are visible without scrolling. |
| FR-02 | P0 | **Sticky navigation** with anchor links, active-section highlight and a mobile menu. | Clicking a link scrolls to its section and moves focus there. The active link updates while scrolling. The menu works by keyboard. |
| FR-03 | P0 | **About** with the long bio, a "beyond the resume" block and a dark green illustration of a half brain with a gear and circuit-style wires leading out of the right side (licensed through Michelle's Canva subscription, recolored to Forest Green #06402B and supplied as a transparent WebP, decorative and hidden from screen readers). | Renders from `profile.json`. |
| FR-04 | P0 | **Experience timeline**, newest first, with expandable bullets and tech chips. | Each role shows title, organization, dates and 2 to 4 bullets. "Present" shows for open roles. Expand and collapse work by keyboard and announce state. |
| FR-05 | P0 | **Projects grid** with topic filter chips and a detail view. | Filters combine with a clear "All" reset. Opening a card shows problem, approach, result, stack and links in a dialog. Escape closes it and returns focus to the card. The URL hash reflects the open project. |
| FR-06 | P0 | **Skills** grouped by category with cross-links. | Selecting a skill outlines every role and project that lists it and adds a "Uses" tag. Unrelated items keep full contrast. Selecting it again clears the highlight. |
| FR-07 | P0 | **Resume** summary and PDF download. | One PDF download. All links return 200 after deploy. |
| FR-08 | P0 | **Contact** by email and LinkedIn, plus GitHub when provided. | Links open correctly. No form and no network call on page load other than static assets. |
| FR-10 | P1 | **Light and dark theme.** | Follows `prefers-color-scheme` on first visit. The toggle persists the choice. Both themes meet contrast requirements in section 9. |
| FR-11 | P1 | **Education and credentials** with verification links where available. | Renders from `credentials.json`. Links open in a new tab with `rel="noopener"`. |
| FR-12 | P2 | **Pipeline walkthrough.** A stepper that animates the document pipeline with synthetic data: webhook, workflow engine, PII guardrail, LLM API, plain-language summary. | Uses no client data. Works by keyboard. Respects reduced motion by showing all steps statically. |
| FR-13 | P2 | **How this site was built.** A short section linking to this spec in the repo. | Link resolves. Text: "I planned and designed this site myself, then built it with Claude. I decided what goes on every page and how it looks, and I checked each piece as it came together. It's a React app with no trackers or cookies, hosted on GitHub Pages." |
| FR-14 | P2 | **Print stylesheet** for a clean one-page print of the resume content. | Browser print preview shows no navigation or theme toggle and fits two pages or fewer. |

## 6. UX spec

The page is one scrolling screen of seven bands, in the order below, with a sticky header. The visual mockup (desktop, mobile and the project dialog) is the companion design; where this table and the mockup disagree, the table wins and the mockup gets fixed.

| # | Band (anchor) | Purpose | Components |
| --- | --- | --- | --- |
| 0 | Header (sticky) | Orient and navigate | MA monogram and name, links to About, Experience, Projects, Skills and Contact, theme toggle, Resume button |
| 1 | Hero (`#top`) | Answer "who and what" in 30 seconds | Name, headline, subtitle, value statement, three actions, portrait, four stat tiles |
| 2 | About (`#about`) | Make her human | Long bio, "beyond the resume" chips, brain-and-network illustration |
| 3 | Experience (`#experience`) | Show the path and the impact | Vertical timeline, expandable roles, tech chips |
| 4 | Projects (`#projects`) | Prove she ships | Topic filter chips, featured case-study card, project grid, detail dialog, pipeline walkthrough (P2) |
| 5 | Skills and credentials (`#skills`) | Let recruiters scan keywords | Grouped skill chips with cross-highlighting, degrees and certifications |
| 6 | Resume and contact (`#contact`) | Convert interest into action | Resume download card (one PDF), email, LinkedIn, GitHub, "open to" line |
| 7 | Footer | Close | Copyright year, link to the build spec, back to top |

**Responsive behavior**

- Under 640 px: one column, header collapses into a menu button, stat tiles in a 2 by 2 grid, timeline keeps a left rail, project cards stack.
- 640 to 1023 px: two-column project grid, inline navigation.
- 1024 px and up: content width capped at 1120 px, hero in two columns (text left, portrait and stats right), project grid in three columns with the featured card spanning two.

**Interaction rules**

- Transitions last 150 to 250 ms. No scroll hijacking, parallax or autoplay.
- Every interactive element has a visible focus ring: 2 px accent outline with 2 px offset.
- With `prefers-reduced-motion`, animation is replaced by instant state changes.
- The project dialog uses the native `<dialog>` element with focus trap, Escape to close and focus return.

**States and fallbacks**

- Optional fields that are empty (GitHub, photo) hide their element instead of showing a blank.
- `<noscript>` shows name, headline, email, LinkedIn and the resume link.
- Broken or missing images fall back to the monogram or a neutral gradient tile.

**Copy rules.** First person. Sentences under 25 words. Numbers over adjectives. Each experience bullet starts with a verb and ends with a result or the stack used.

**Mockup.** The mockup holds four artboards: the desktop page, the mobile page, the mobile menu and the featured project dialog. Dashed boxes in it mark content still to be supplied.

## 7. Visual design tokens

The look is a cool off-white canvas, deep slate text, a forest green accent and a sage mint highlight, with a serif display face to sound personal and a mono face for the technical details. Tokens are CSS custom properties on `:root` and `[data-theme="dark"]`. Values are starting points: run a contrast check before launch.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | #F8FAFC (Cool Off-White) | #0F172A | Page canvas |
| `--surface` | #FFFFFF (Crisp White) | #1E293B | Project cards, code blocks, skill containers, dialog |
| `--surface-alt` | #F1F5F9 | #172033 | Tinted bands, chips |
| `--ink` | #0F172A (Deep Slate) | #F8FAFC | Headings and body copy |
| `--ink-muted` | #475569 (Muted Slate) | #94A3B8 | Dates, tech stack tags, metadata |
| `--line` | #E2E8F0 | #334155 | Borders, timeline rail |
| `--accent` | #06402B (Forest Green) | #10B981 | Primary buttons, active links, section borders, focus ring |
| `--accent-ink` | #FFFFFF | #0F172A | Text on accent |
| `--accent-2` | #10B981 (Sage Mint) | #34D399 | Live status dots, hover tints, terminal-style prompts |

**Palette rules**

- The six light-theme colors named in the table are the supplied palette. Surface alt, line and every dark value are proposed additions.
- Sage Mint measures about 2.5:1 on white and on the page background. That is below 3:1 for UI parts and 4.5:1 for text, so on light surfaces it is decorative only: status dots, top borders on stat tiles and hover tints, always paired with text or another signal. Text on a mint fill uses Deep Slate (about 7:1).
- Forest Green measures about 11:1 on the page background, so it carries links, primary buttons, focus rings and active states in the light theme.
- In the dark theme the roles flip: Sage Mint becomes the accent because Forest Green is too dark to read on slate.
- Violet 700 `#6D28D9` (`#A78BFA` in the dark theme, about 7:1 on white and 6.5:1 on the tint) marks `<TBF by MC>` placeholders in the mockup. It is an authoring aid and is not shipped.

**Contact band and footer.** In the light theme these two bands use Forest Green `#06402B` as their background. Body text on them is Cool Off-White (about 11:1) and secondary text is `#CBD5E1`. Sage Mint reaches about 4.7:1 on that green, so it works for links and eyebrow text here, and buttons use a mint fill with Deep Slate text. The resume card sits on a darker green, `#042F20`, with a `#1F5A43` border. Both greens beyond `#06402B` are proposed.

| Role | Face | Size and weight |
| --- | --- | --- |
| Display (H1, H2, stats) | Fraunces | H1 `clamp(2.5rem, 5vw + 1rem, 4rem)` weight 600. H2 `clamp(1.75rem, 3vw + 0.5rem, 2.5rem)` weight 600 |
| Body and UI | Inter | 1rem, line height 1.6, weights 400, 500, 600 |
| Chips, dates, code | JetBrains Mono | 0.8125rem, weight 500 |

Fonts are self-hosted through `@fontsource` packages as WOFF2 with `font-display: swap`, so no request leaves the site.

**Spacing, shape, motion**

- Spacing scale in px: 4, 8, 12, 16, 24, 32, 48, 72, 112. Band padding is 72 on mobile and 112 on desktop.
- Content width 1120 px, side gutters 20 px on mobile and 32 px on desktop.
- Radius: 12 px cards, 8 px buttons, 999 px chips and pills. Cards use a 1 px `--line` border and a soft shadow on hover only.
- Motion: 150 ms for hover and color, 250 ms for dialog and expand. Easing `cubic-bezier(0.2, 0, 0, 1)`.
- Color is never the only signal: active filters and selected skills also change weight or add a check mark.

## 8. Technical architecture

A static React single-page app, built by Vite, deployed to GitHub Pages by GitHub Actions. There is no server: content is JSON bundled at build time.

| Concern | Choice | Notes |
| --- | --- | --- |
| Framework | React, Vite, TypeScript | Current stable versions. Strict mode on. |
| Styling | Plain CSS with custom properties, CSS Modules per component | No UI kit and no Tailwind, matching the React, HTML and CSS brief. |
| Content | JSON files in `src/content`, typed by `src/content/types.ts` | A bad shape fails `tsc`, not the browser. |
| State | React state plus the URL (`#project-id`) | No state library. |
| Routing | None. One page with anchor links. | Avoids Pages refresh 404s. |
| Fonts and icons | `@fontsource` packages, inline SVG | No third-party requests. |
| Unit tests | Vitest, React Testing Library | Filters and content schema. |
| End-to-end and accessibility | Playwright, axe-core | Runs at 390 and 1280 px wide. |
| Quality gates | ESLint, Prettier, `tsc --noEmit` | Run on every push. |
| Hosting and CI | GitHub Pages, GitHub Actions | Pages source set to "GitHub Actions". Vite `base` is `/`. |

**Repository layout**

```text
hellomc.github.io/
├─ .github/workflows/deploy.yml
├─ CLAUDE.md                 working agreement for Claude (section 10)
├─ docs/SPEC.md              this document exported to Markdown
├─ public/
│  ├─ resume/                one PDF with a neutral name
│  └─ og-image.png, favicon.svg, robots.txt, sitemap.xml
├─ scripts/check-tbf.mjs      fails the build while a placeholder remains
├─ src/
│  ├─ content/                profile, experience, projects, skills, credentials (.json) + types.ts
│  ├─ components/             Header, Hero, About, Timeline, ProjectGrid, ProjectDialog,
│  │                          Skills, Contact, ThemeToggle
│  ├─ hooks/                  useTheme, useScrollSpy
│  ├─ styles/                 tokens.css, base.css
│  └─ App.tsx, main.tsx
├─ tests/                     unit and e2e
└─ index.html
```

**Deploy workflow.** On push to `main`: check out, install with `npm ci`, run lint, type check and unit tests, run `check-tbf`, build, then `configure-pages`, `upload-pages-artifact` from `dist` and `deploy-pages`. Permissions: `contents: read`, `pages: write`, `id-token: write`. Pull requests run everything except the deploy and allow placeholders, so drafts stay buildable.

**Before the first deploy.** Rename and archive the old repository first. GitHub serves a user site only from a repository named exactly `hellomc.github.io`, so the new repo cannot take that name until the old one is renamed (for example `hellomc.github.io-v1`).

## 9. Non-functional requirements

The launch bar is WCAG 2.2 AA, Lighthouse 95 or higher on mobile, and no personal or client data published by accident.

| Area | Requirement | How it is verified |
| --- | --- | --- |
| Accessibility | WCAG 2.2 AA. Text contrast at least 4.5:1, large text and UI parts at least 3:1. Fully usable by keyboard. Skip link, landmarks, one `h1` and ordered headings. Touch targets at least 44 px. Works at 200% zoom. | axe-core reports no serious or critical issues in both themes. Manual keyboard pass. Screen reader spot check before launch (VoiceOver or NVDA) |
| Performance | Lighthouse mobile at least 95 for Performance, Accessibility, Best Practices and SEO. LCP under 2.5 s, CLS under 0.1, INP under 200 ms. JavaScript under 150 KB gzipped (a target to keep the bundle lean). | Lighthouse CI step on pull requests |
| Images | WebP or AVIF, explicit width and height, lazy-loaded below the fold, alt text on every meaningful image. | Lint rule plus manual review |
| SEO and sharing | Unique title and meta description, canonical URL `https://hellomc.github.io/`, Open Graph and Twitter card tags, JSON-LD `Person`, `robots.txt`, `sitemap.xml`. | Check the link preview on LinkedIn and in a Slack message |
| Privacy | Personal identifiers, such as a phone number or home address, and client names are not published. No cookies or third-party trackers. PDFs have metadata stripped. Project copy uses disclosure levels: level 1 gives the outcome only, level 2 names kinds of tools without vendor or product names, level 3 names products. The document pipeline stays at level 2 on the site. The resume and Michelle's own projects may name products (level 3). The site uses no analytics. | Review the built `dist` folder and the resume PDF before launch |
| Content integrity | `scripts/check-tbf.mjs` fails the production build if any content string still contains `<TBF by MC>`. Every number traces to the resume or to Michelle. | CI log |
| Browser support | Last two versions of Chrome, Edge, Firefox and Safari, plus current iOS Safari. | Playwright on Chromium, Firefox and WebKit |
| Maintainability | Adding a role or project means editing JSON only. README explains how. | Add a dummy project in a test |

## 10. Build plan with Claude

Build in eleven small phases, one branch and pull request each. Start by exporting this document to `docs/SPEC.md` in the new repo and saving the working agreement below as `CLAUDE.md`, so Claude reads both at the start of every session.

```markdown
# Working agreement
- Read docs/SPEC.md and everything in src/content before changing code. The spec wins over assumptions.
- Never invent facts, metrics, dates, links or client details. When something is missing, write "<TBF by MC>" and add it to the open items in the PR description.
- One phase per branch. Keep pull requests small and describe which FR and NFR ids they cover.
- Before saying a task is done, run lint, typecheck, unit tests and build, and report the results.
- Prefer platform features (<dialog>, CSS custom properties) over new dependencies. Ask before adding a dependency.
- Accessibility is part of done: keyboard works, axe is clean, focus is visible.
- Never publish personal identifiers or client names.
```

| Phase | Scope | Prompt to give Claude | Done when |
| --- | --- | --- | --- |
| 1 | Scaffold and deploy | "Read spec sections 8 and 9. Scaffold Vite, React and TypeScript with the repo layout, ESLint, Prettier, Vitest and the deploy workflow. Ship a placeholder page." | Placeholder is live at hellomc.github.io and CI is green |
| 2 | Content and types | "Create `types.ts` and the five JSON files from section 4 using the exact wording and `<TBF by MC>` for gaps. Add `check-tbf.mjs` and a schema test." | `tsc` passes. Production build fails on a placeholder. Preview build passes |
| 3 | Tokens, layout, header, theme | "Implement section 7 tokens, base styles, the sticky header with scroll-spy and mobile menu, and the theme toggle (FR-02, FR-10)." | Both themes render, axe is clean, menu works by keyboard |
| 4 | Hero and About | "Build FR-01 and FR-03 from `profile.json` to match the mockup." | Hero fits the first screen at 390 and 1280 px wide |
| 5 | Experience | "Build the timeline with expandable roles and tech chips (FR-04)." | Matches `experience.json`. Expand state is announced |
| 6 | Projects | "Build the filterable grid, featured card and `<dialog>` detail with hash deep links (FR-05)." | Filters, focus return and hash links pass tests |
| 7 | Skills and credentials | "Build grouped skills with cross-highlighting and the credentials list (FR-06, FR-11)." | Selecting a skill dims unrelated roles and projects |
| 8 | Resume, contact | "Add the resume card and the contact band (FR-07, FR-08)." | Resume downloads and contact links work |
| 9 | Polish and hardening | "Add SEO tags, Open Graph image, JSON-LD, noscript, print styles. Run Lighthouse, axe and Playwright (section 9, FR-14)." | All section 9 targets met |
| 10 | Extras (P2) | "Build the pipeline walkthrough with synthetic data and the how-it-was-built section (FR-12, FR-13)." | Works by keyboard and with reduced motion |
| 11 | Launch | "List every remaining `<TBF by MC>`. After I fill them, run the full build and deploy." | Section 11 checklist is complete |

## 11. Definition of done

The site launches when every box below is ticked.

- [ ] All P0 requirements (FR-01 to FR-08) pass their acceptance criteria.
- [ ] P1 requirements are shipped, or deferred in the README with a reason.
- [ ] No `<TBF by MC>` remains and the production build passes.
- [ ] Every fact and number matches a resume or a source Michelle approved.
- [ ] axe and contrast checks are clean in light and dark themes.
- [ ] Lighthouse mobile scores 95 or higher in all four categories.
- [ ] Every interaction works with the keyboard alone.
- [ ] Checked at 390, 768 and 1280 px wide in Chrome, Safari and Firefox.
- [ ] Link preview checked on LinkedIn.
- [ ] The resume PDF has a neutral file name, stripped metadata and no hidden-by-default details.
- [ ] Every external link returns 200.
- [ ] Old repo is renamed and archived. New repo deploys from `main` to https://hellomc.github.io.
- [ ] LinkedIn, the GitHub profile README and the resume point to the new site.

## 12. Open items

These are the only items left at launch.

- [ ] **Case study detail.** Constraints, lessons learned and the architecture diagram for the featured project show a muted, dashed "To be updated soon" tag until supplied.
- [ ] **Skills list.** The skills section shows a muted "To be updated soon" note until the list is final.
- [ ] **Screen reader check.** Test the finished site with VoiceOver (Mac or iPhone) or NVDA (Windows) before launch.

**Deferred content.** Content that is not ready can be marked `<SOON>` in a content file. The site then shows a muted, dashed "To be updated soon" tag in its place, and `scripts/check-tbf.mjs` ignores it. `<TBF by MC>` still fails the production build, so use `<SOON>` only for content that is safe to ship unfinished.
