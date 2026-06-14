import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Github,
  Search,
  Sparkles,
} from 'lucide-react';

type Solution = {
  organisation: string;
  name: string;
  team: string;
  problem: string;
  summary: string;
  tags: string[];
  demoUrl: string | null;
  codeUrl: string | null;
};

const solutions: Solution[] = [
  {
    organisation: "Mary's House Services",
    name: 'Funding Opportunity Finder',
    team: 'Night Shift',
    problem:
      'Grant and donor prospect research currently takes more than 10 hours of manual work each week.',
    summary:
      "An AI-powered web app that crawls Australian government portals, foundations and corporate programs to find relevant grants. It ranks opportunities against Mary's House's profile, assesses eligibility and generates an editable eight-section application draft using the organisation's existing story, statistics and programs.",
    tags: ['Grants', 'Research', 'Drafting'],
    demoUrl:
      'https://drive.google.com/file/d/1ccIfGG6OteTFeyWnyivHReHlTQS_lE0t/view?usp=sharing',
    codeUrl: 'https://github.com/timothystokes/marys-house-gdAI-hack',
  },
  {
    organisation: "Mary's House Services",
    name: 'FundMatch',
    team: 'FundFinder',
    problem:
      'A four-person team does not have the capacity to continuously search, assess and prepare grant applications.',
    summary:
      'A dedicated AI agent that scans more than 15 government, grant and foundation websites overnight. It filters eligibility, flags deadlines, ranks relevant opportunities, emails staff when a strong match appears and generates a structured application draft in the funder’s format.',
    tags: ['Agents', 'Grants', 'Alerts'],
    demoUrl:
      'https://artgallery-my.sharepoint.com/:p:/g/personal/yvette_pratt_ag_nsw_gov_au/IQDcyeXyBAWRT5xf2_1wLaTmAV_E5AUHWU3dlEc6Nihy2-I?e=boFdrW',
    codeUrl: 'https://github.com/obhinnipriya/hackathon-GdAI-Hack-Day_.',
  },
  {
    organisation: 'human&co',
    name: 'Compliance Dashboard',
    team: 'Koala And Co',
    problem:
      'Recurring obligations across WHS, finance, HR, policy and governance are tracked manually across spreadsheets.',
    summary:
      'A compliance dashboard that gives each team member a personalised task queue, automatically ordered by priority so critical and urgent obligations are surfaced first and are less likely to be missed.',
    tags: ['Compliance', 'Tasks', 'Prioritisation'],
    demoUrl: 'https://canva.link/43rgv1eifmar3wt',
    codeUrl: 'https://github.com/Nayanshres/Hackathons.git',
  },
  {
    organisation: "Mary's House Services",
    name: 'Fund Scout',
    team: 'Black Pink',
    problem:
      'Grant and donor prospect research produces too many options and requires significant manual assessment.',
    summary:
      'An AI grant discovery tool that calculates relevance scores to rank funding opportunities and uses a chatbot to help staff narrow the list and select the most suitable grants.',
    tags: ['Grants', 'Ranking', 'Chatbot'],
    demoUrl: null,
    codeUrl: 'https://github.com/ryxn0005/fund-scout/',
  },
  {
    organisation: 'Two Good Co.',
    name: 'Close the Loop',
    team: 'Close the Loop',
    problem:
      'Donation, delivery and wellbeing data is fragmented, making it difficult to trace outcomes and communicate impact.',
    summary:
      'A unified Next.js platform that turns operational spreadsheets into traceable donation outcomes through donor-to-shelter matching, partner-safe exports and thank-you emails. It also produces reproducible wellbeing reports, supports weekly allocation tracking and provides AI-assisted questions and answers over de-identified data.',
    tags: ['Donations', 'Traceability', 'Reporting'],
    demoUrl:
      'https://docs.google.com/presentation/d/18b62ifAfoQUu9nOf8D1td3tmN0_f9RDN/edit?slide=id.p10#slide=id.p10',
    codeUrl: 'https://github.com/luminateaustralia/g-dai',
  },
  {
    organisation: 'LifeChanger',
    name: 'ImpactLensAI',
    team: 'Musketeer',
    problem:
      'Workshop, feedback and program data requires extensive manual analysis before it can demonstrate impact.',
    summary:
      'An AI-powered impact intelligence tool that analyses quantitative scores and qualitative comments to identify themes, trends, risks and evidence-backed success factors. It generates tailored reports for funders, schools and internal teams, along with de-identified impact stories from participant feedback.',
    tags: ['Impact', 'Analytics', 'Storytelling'],
    demoUrl: 'https://www.canva.com/design/DAHLAf4qp0s/guFXXkrP3Kvv65D5dr2fbw/edit',
    codeUrl: 'https://github.com/LukiSky/hackadayfun.git',
  },
  {
    organisation: 'Two Good Co.',
    name: 'Live Impact Dashboard',
    team: 'Namjai',
    problem:
      'Impact report generation requires manual data entry and does not provide a current view of program data.',
    summary:
      'Two Gemini-powered features automate data entry from CSnet into Excel and display the resulting information in a live dashboard. One upload produces both outputs, reducing repetitive work and making impact data visible sooner.',
    tags: ['Data Entry', 'Dashboard', 'Gemini'],
    demoUrl: 'https://canva.link/s26ok8a88jxzxsy',
    codeUrl: 'https://github.com/teepakorn326/G-Dai-project',
  },
  {
    organisation: "Mary's House Services",
    name: 'IT Support Triage',
    team: 'Team JLab',
    problem:
      'Routine IT and maintenance requests require manual triage before staff receive the right help.',
    summary:
      'An AI-powered chatbot that reads support requests written in plain English, assesses urgency and responds with the appropriate action. It can provide self-help steps, notify the IT contact or immediately escalate critical issues with a direct phone number.',
    tags: ['IT Support', 'Triage', 'Chatbot'],
    demoUrl: 'https://canva.link/i80u7qtk9v82zbv',
    codeUrl: null,
  },
  {
    organisation: 'LifeChanger',
    name: 'LifeChanger Data Copilot',
    team: 'Lateam',
    problem:
      'Rich workshop feedback is analysed manually one workshop at a time, leaving trends and drivers of outcomes buried.',
    summary:
      "An AI platform that lets LifeChanger staff ask plain-English questions about workshop performance and receive grounded answers, suitable charts and a written summary. The same engine can create funder impact stories, school wellbeing snapshots and internal risk flags from LifeChanger's existing data export.",
    tags: ['Data Copilot', 'Charts', 'Reporting'],
    demoUrl:
      'https://docs.google.com/presentation/d/1VIBjYlHJTrOQqHk6MFsEYg_kA6yzPM2v/edit?slide=id.p11#slide=id.p11',
    codeUrl: 'https://github.com/NhatNguyen3001/LaTeam--LifeChanger',
  },
  {
    organisation: 'Two Good Co.',
    name: 'Impact Loop',
    team: 'dot. dot.',
    problem:
      'Disconnected donation, delivery and shelter data makes it hard to show donors where their support went.',
    summary:
      'A two-layer AI system that first unifies donation, delivery and shelter information into a single source of truth, then generates personalised donor updates and automated CSR and ESG reports for corporate partners.',
    tags: ['Donor Updates', 'Impact', 'ESG'],
    demoUrl:
      'https://docs.google.com/document/d/1laa7dMPqhj49LZtzoEL6IhClcVIqEZRKWeni6GGY23E/edit?usp=sharing',
    codeUrl: 'https://github.com/beamjc/two-good-closed-the-loop',
  },
  {
    organisation: 'human&co',
    name: 'Compliance Tracker',
    team: 'Human²',
    problem:
      'Compliance tasks need clearer ownership, scheduling, permissions and progress tracking.',
    summary:
      'A compliance tracker that automatically organises tasks with tags, visualises deadlines in a calendar and supports permission roles such as primary owner and co-owner. Status labels make it easy to see work that is new, in progress or completed.',
    tags: ['Compliance', 'Calendar', 'Roles'],
    demoUrl: 'https://canva.link/ss1dwq2btyz4maa',
    codeUrl: 'https://github.com/mbniac/gdai',
  },
];

const organisations = ['All', ...new Set(solutions.map((solution) => solution.organisation))];

function SolutionCard({ solution }: { solution: Solution }) {
  const renderAction = (
    url: string | null,
    className: string,
    label: string,
    icon: ReactNode,
  ) => {
    if (!url) {
      return (
        <span className={`${className} action-disabled`} aria-disabled="true">
          {icon}
          {label}
        </span>
      );
    }

    return (
      <a
        className={className}
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${label} for ${solution.name} (opens in a new tab)`}
      >
        {icon}
        {label}
      </a>
    );
  };

  return (
    <article className="solution-card">
      <div className="card-heading">
        <div className="organisation">
          <Building2 size={19} strokeWidth={1.9} aria-hidden="true" />
          <span>{solution.organisation}</span>
        </div>
        <h2>{solution.name}</h2>
        <p className="team-name">by {solution.team}</p>
      </div>

      <div className="problem-box">
        <span>Problem</span>
        <p>{solution.problem}</p>
      </div>

      <p className="solution-summary">{solution.summary}</p>

      <ul className="tag-list" aria-label={`${solution.name} tags`}>
        {solution.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="card-actions">
        {renderAction(
          solution.demoUrl,
          'action-button action-primary',
          'Live demo',
          <ArrowUpRight size={19} aria-hidden="true" />,
        )}
        {renderAction(
          solution.codeUrl,
          'action-button action-secondary',
          'Code',
          <Github size={19} aria-hidden="true" />,
        )}
      </div>
    </article>
  );
}

function App() {
  const [query, setQuery] = useState('');
  const [activeOrganisation, setActiveOrganisation] = useState('All');

  const filteredSolutions = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return solutions.filter((solution) => {
      const matchesOrganisation =
        activeOrganisation === 'All' || solution.organisation === activeOrganisation;
      const searchableText = [
        solution.name,
        solution.team,
        solution.organisation,
        solution.problem,
        solution.summary,
        ...solution.tags,
      ]
        .join(' ')
        .toLowerCase();

      return matchesOrganisation && (!searchTerm || searchableText.includes(searchTerm));
    });
  }, [activeOrganisation, query]);

  return (
    <div className="site-shell">
      <header className="hero">
        <a className="back-link" href="https://g-dai-nonprofit-ai-au.bolt.host/">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to G&apos;dAI
        </a>
        <div className="eyebrow">
          <Sparkles size={16} aria-hidden="true" />
          Built for social good
        </div>
        <h1>Hack Day Solutions</h1>
        <div className="title-rule" aria-hidden="true" />
        <p>
          Explore the AI tools our teams built to tackle real problems shared by
          nonprofit organisations.
        </p>
      </header>

      <main className="solutions-section">
        <div className="controls">
          <label className="search-field">
            <Search size={21} aria-hidden="true" />
            <span className="sr-only">Search solutions</span>
            <input
              type="search"
              placeholder="Search solutions, teams, tags..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="filter-list" aria-label="Filter solutions by nonprofit">
            {organisations.map((organisation) => (
              <button
                className={activeOrganisation === organisation ? 'active' : ''}
                key={organisation}
                type="button"
                onClick={() => setActiveOrganisation(organisation)}
                aria-pressed={activeOrganisation === organisation}
              >
                {organisation}
              </button>
            ))}
          </div>
        </div>

        <div className="results-meta" aria-live="polite">
          <span>
            {filteredSolutions.length}{' '}
            {filteredSolutions.length === 1 ? 'solution' : 'solutions'}
          </span>
          <span className="results-line" aria-hidden="true" />
        </div>

        {filteredSolutions.length > 0 ? (
          <div className="solution-grid">
            {filteredSolutions.map((solution) => (
              <SolutionCard key={`${solution.organisation}-${solution.name}`} solution={solution} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={32} aria-hidden="true" />
            <h2>No solutions found</h2>
            <p>Try a different search term or nonprofit filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveOrganisation('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      <footer>
        <p>Open solutions, shared learning, greater impact.</p>
        <span>G&apos;dAI · AI for Social Good</span>
      </footer>
    </div>
  );
}

export default App;
