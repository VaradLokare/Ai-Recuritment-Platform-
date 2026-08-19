import { type ReactElement } from 'react'
import type { PageDefinition, PageKind } from '../pages'

const dashboardStats = [
  ['Jobs', '48', '+12%'],
  ['Applications', '12.8k', '+31%'],
  ['Interviews', '284', '+18%'],
  ['Selected', '96', '+9%'],
]

const candidates = [
  ['Aarav Mehta', 'Senior ML Engineer', '96%', 'Shortlist'],
  ['Priya Nair', 'Frontend Lead', '92%', 'Interview'],
  ['Kabir Sharma', 'Data Scientist', '88%', 'Review'],
  ['Mira Iyer', 'Product Analyst', '84%', 'Hold'],
]

const jobs = [
  ['Principal AI Engineer', 'Engineering', 'Remote', '284 applicants'],
  ['Recruitment Analyst', 'People Ops', 'Bengaluru', '96 applicants'],
  ['Frontend Platform Lead', 'Product', 'Hybrid', '142 applicants'],
]

const analytics = [
  ['Applications', 100],
  ['Screened', 72],
  ['Interviewed', 46],
  ['Selected', 18],
  ['Joined', 9],
] as const

const adminStats = [
  ['Companies', '128'],
  ['Recruiters', '642'],
  ['Candidates', '18.4k'],
  ['Revenue', '$92k'],
  ['AI Usage', '71%'],
  ['Server Status', 'Healthy'],
]
export function PageRenderer({
  page,
  runAction,
}: {
  page: PageDefinition
  runAction: (label: string) => void
}) {
  const contentByKind: Record<PageKind, ReactElement> = {
    landing: <LandingPage runAction={runAction} />,
    auth: <AuthPage page={page} runAction={runAction} />,
    dashboard: <DashboardPage />,
    profile: <ProfilePage page={page} />,
    form: <FormPage page={page} runAction={runAction} />,
    listing: <ListingPage page={page} />,
    detail: <DetailPage page={page} runAction={runAction} />,
    candidate: <CandidatePage runAction={runAction} />,
    resume: <ResumePage />,
    ai: <AIPage page={page} runAction={runAction} />,
    interview: <InterviewPage page={page} />,
    coding: <CodingPage runAction={runAction} />,
    analytics: <AnalyticsPage page={page} />,
    calendar: <CalendarPage runAction={runAction} />,
    messages: <MessagesPage runAction={runAction} />,
    notifications: <NotificationsPage />,
    admin: <AdminPage page={page} />,
    billing: <BillingPage page={page} runAction={runAction} />,
    content: <ContentPage page={page} />,
    support: <SupportPage page={page} runAction={runAction} />,
    system: <SystemPage page={page} runAction={runAction} />,
    mobile: <MobilePage page={page} runAction={runAction} />,
  }

  return (
    <div className="page-stage">
      <section className="page-hero-card">
        <div>
          <span className="eyebrow">{page.category}</span>
          <h2>{page.title}</h2>
          <p>{page.description}</p>
        </div>
        <div className="page-health">
          <strong>98%</strong>
          <span>UI readiness</span>
        </div>
      </section>
      {contentByKind[page.kind]}
    </div>
  )
}

function LandingPage({ runAction }: { runAction: (label: string) => void }) {
  return (
    <div className="landing-layout">
      <section className="hero-copy-card">
        <span className="eyebrow">LinkedIn + Workday + Greenhouse + AI</span>
        <h2>Hire smarter with AI across the entire recruiting lifecycle.</h2>
        <p>
          AI-ranked candidates, resume intelligence, interviews, coding tests, scheduling,
          messages, analytics, billing, and admin controls in one polished platform.
        </p>
        <div className="button-row left">
          <button className="primary-button" type="button" onClick={() => runAction('Start trial')}>
            Start Free Trial
          </button>
          <button type="button" onClick={() => runAction('Watch demo')}>
            Watch Demo
          </button>
        </div>
      </section>
      <section className="pipeline-preview">
        {candidates.slice(0, 3).map(([name, role, score], index) => (
          <article key={name}>
            <span className="avatar">{index + 1}</span>
            <div>
              <strong>{name}</strong>
              <small>{role}</small>
            </div>
            <b>{score}</b>
          </article>
        ))}
      </section>
    </div>
  )
}

function AuthPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="two-column">
      <section className="illustration-panel">
        <h2>{page.title}</h2>
        <p>Secure access, role-aware onboarding, verification, and enterprise account controls.</p>
        <div className="role-grid">
          {['HR', 'Candidate', 'Admin', 'Recruiter'].map((item) => (
            <button key={item} type="button" onClick={() => runAction(`Selected ${item}`)}>
              {item}
            </button>
          ))}
        </div>
      </section>
      <form className="form-panel">
        <label>
          Email
          <input placeholder="name@company.com" />
        </label>
        <label>
          Password or code
          <input placeholder="Enter secure credential" />
        </label>
        <label>
          Workspace
          <input placeholder="company.apexhire.ai" />
        </label>
        <button className="primary-button" type="button" onClick={() => runAction(page.primaryAction)}>
          {page.primaryAction}
        </button>
      </form>
    </div>
  )
}

function DashboardPage() {
  return (
    <div className="dashboard-layout">
      <div className="metric-grid">
        {dashboardStats.map(([label, value, delta]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{delta} this month</small>
          </article>
        ))}
      </div>
      <AnalyticsPanel />
      <ActivityPanel />
    </div>
  )
}

function ProfilePage({ page }: { page: PageDefinition }) {
  return (
    <div className="two-column">
      <section className="profile-card">
        <div className="profile-cover" />
        <span className="large-avatar">{page.title.charAt(0)}</span>
        <h2>{page.title}</h2>
        <p>{page.description}</p>
        <div className="tag-cloud">
          {['Verified', 'Hiring active', 'AI enabled', 'Public profile'].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
      <section className="form-panel">
        {['Display name', 'Email', 'LinkedIn', 'Portfolio', 'Location'].map((field) => (
          <label key={field}>
            {field}
            <input placeholder={field} />
          </label>
        ))}
      </section>
    </div>
  )
}

function FormPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <form className="form-panel">
      <div className="form-grid">
        {['Title', 'Department', 'Location', 'Experience', 'Salary', 'Owner'].map((field) => (
          <label key={field}>
            {field}
            <input placeholder={`${field} for ${page.title}`} />
          </label>
        ))}
        <label className="full-span">
          Description
          <textarea placeholder="Write details, requirements, benefits, instructions, and approval notes." />
        </label>
      </div>
      <div className="button-row">
        <button type="button" onClick={() => runAction(page.secondaryAction)}>
          {page.secondaryAction}
        </button>
        <button className="primary-button" type="button" onClick={() => runAction(page.primaryAction)}>
          {page.primaryAction}
        </button>
      </div>
    </form>
  )
}

function ListingPage({ page }: { page: PageDefinition }) {
  const rows = page.title.includes('Job') ? jobs : candidates

  return (
    <section className="panel">
      <div className="table-toolbar">
        <input placeholder={`Search ${page.title.toLowerCase()}`} />
        <select aria-label="Status">
          <option>All statuses</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Archived</option>
        </select>
      </div>
      <div className="data-table">
        {rows.map((row) => (
          <article key={row.join('-')}>
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
            <button type="button">Open</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function DetailPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="detail-layout">
      <section className="panel">
        <h3>{page.title}</h3>
        <p>{page.description}</p>
        <div className="timeline">
          {['Submitted', 'Screened', 'Interviewed', 'Offer', 'Joined'].map((step, index) => (
            <span className={index < 3 ? 'done' : ''} key={step}>
              {step}
            </span>
          ))}
        </div>
      </section>
      <aside className="side-panel">
        <strong>Next best action</strong>
        <p>AI recommends scheduling the next step within 24 hours to maintain candidate momentum.</p>
        <button className="primary-button" type="button" onClick={() => runAction(page.primaryAction)}>
          {page.primaryAction}
        </button>
      </aside>
    </div>
  )
}

function CandidatePage({ runAction }: { runAction: (label: string) => void }) {
  return (
    <div className="candidate-layout">
      <ProfilePage
        page={{
          title: 'Aarav Mehta',
          category: 'Company / HR',
          kind: 'candidate',
          description: 'Senior ML engineer with strong LLM, platform, and MLOps experience.',
          primaryAction: 'Shortlist',
          secondaryAction: 'Reject',
        }}
      />
      <section className="side-panel">
        {['ATS Score 96', 'Technical 94', 'Communication 88', 'Joining Probability 79'].map((score) => (
          <span key={score}>{score}</span>
        ))}
        <button className="primary-button" type="button" onClick={() => runAction('Candidate shortlisted')}>
          Shortlist
        </button>
      </section>
    </div>
  )
}

function ResumePage() {
  return (
    <div className="two-column">
      <section className="upload-panel">
        <strong>Upload Resume</strong>
        <p>Drag and drop PDF, DOCX, or TXT resume files.</p>
      </section>
      <section className="panel">
        <h3>Extracted Resume Intelligence</h3>
        <div className="tag-cloud">
          {['Python', 'React', 'MLOps', 'Leadership', 'NLP', 'System Design'].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
        <AnalyticsPanel compact />
      </section>
    </div>
  )
}

function AIPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="ai-grid">
      {candidates.slice(0, 3).map(([name, role, score]) => (
        <article className="candidate-match" key={name}>
          <div>
            <strong>{name}</strong>
            <small>{role}</small>
          </div>
          <b>{score}</b>
          <p>Strong match on core skills, project evidence, communication, and availability.</p>
        </article>
      ))}
      <section className="panel full-span">
        <h3>{page.title}</h3>
        <p>{page.description}</p>
        <button className="primary-button" type="button" onClick={() => runAction(page.primaryAction)}>
          {page.primaryAction}
        </button>
      </section>
    </div>
  )
}

function InterviewPage({ page }: { page: PageDefinition }) {
  return (
    <div className="interview-layout">
      <section className="chat-panel">
        <div className="message ai">Hello Varad. Let us begin with your most relevant project.</div>
        <div className="message user">I built an AI recruitment platform with resume parsing and interviews.</div>
        <input placeholder="Type answer, record voice, or attach video..." />
      </section>
      <aside className="side-panel">
        <h3>{page.title}</h3>
        {['Progress 1/10', 'Communication 88', 'Technical 92', 'Confidence 81'].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </aside>
    </div>
  )
}

function CodingPage({ runAction }: { runAction: (label: string) => void }) {
  return (
    <div className="coding-layout">
      <section className="panel">
        <h3>Question</h3>
        <p>Find the earliest interview slot shared by recruiter and candidate calendars.</p>
        <ul>
          <li>Return the first valid slot.</li>
          <li>Respect timezone and availability windows.</li>
          <li>Optimize for candidate preference.</li>
        </ul>
      </section>
      <section className="code-editor">
        <select aria-label="Language">
          <option>JavaScript</option>
          <option>Python</option>
          <option>Java</option>
        </select>
        <pre>{`function findSlot(calendars) {
  return calendars.flat().find(slot => slot.available)
}`}</pre>
        <div className="button-row">
          <button type="button" onClick={() => runAction('Tests passed')}>
            Run
          </button>
          <button className="primary-button" type="button" onClick={() => runAction('Submitted')}>
            Submit
          </button>
        </div>
      </section>
    </div>
  )
}

function AnalyticsPage({ page }: { page: PageDefinition }) {
  return (
    <div className="dashboard-layout">
      <AnalyticsPanel />
      <section className="panel">
        <h3>{page.title}</h3>
        <div className="chart-grid">
          {['Hiring Trend', 'Department Hiring', 'Average Salary', 'Skill Demand'].map((chart, index) => (
            <article key={chart}>
              <strong>{chart}</strong>
              <div className="mini-bars">
                {[48, 64, 36, 78, 58].map((height, barIndex) => (
                  <i style={{ height: `${height + index * 3 + barIndex}%` }} key={`${chart}-${height}`} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function CalendarPage({ runAction }: { runAction: (label: string) => void }) {
  return (
    <div className="calendar-layout">
      <section className="calendar-grid">
        {Array.from({ length: 30 }, (_, index) => (
          <button key={index} type="button" onClick={() => runAction(`Selected day ${index + 1}`)}>
            <span>{index + 1}</span>
            {index % 5 === 0 && <small>Interview</small>}
          </button>
        ))}
      </section>
      <ActivityPanel />
    </div>
  )
}

function MessagesPage({ runAction }: { runAction: (label: string) => void }) {
  return (
    <div className="messages-layout">
      <section className="thread-list">
        {['Aarav Mehta', 'Priya Nair', 'AI Career Assistant', 'HR Team'].map((thread) => (
          <button key={thread} type="button">
            <strong>{thread}</strong>
            <small>Last message 12m ago</small>
          </button>
        ))}
      </section>
      <section className="chat-panel">
        <div className="message ai">Your interview invite is ready with Google Meet, Zoom, and Teams links.</div>
        <div className="message user">Please send a reminder one hour before the interview.</div>
        <div className="composer">
          <input placeholder="Write message..." />
          <button className="primary-button" type="button" onClick={() => runAction('Message sent')}>
            Send
          </button>
        </div>
      </section>
    </div>
  )
}

function NotificationsPage() {
  return (
    <section className="panel">
      {['Interview rescheduled', 'New candidate reply', 'Coding test submitted', 'Invoice paid'].map((item) => (
        <article className="notification-row" key={item}>
          <strong>{item}</strong>
          <span>Priority</span>
          <button type="button">Mark read</button>
        </article>
      ))}
    </section>
  )
}

function AdminPage({ page }: { page: PageDefinition }) {
  return (
    <div className="admin-layout">
      {adminStats.map(([item, value]) => (
        <article className="metric-card" key={item}>
          <span>{item}</span>
          <strong>{value}</strong>
          <small>{page.title}</small>
        </article>
      ))}
    </div>
  )
}

function BillingPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="pricing-layout">
      {['Starter', 'Professional', 'Enterprise'].map((plan, index) => (
        <article className="pricing-card" key={plan}>
          <h3>{plan}</h3>
          <strong>{index === 0 ? '$99' : index === 1 ? '$399' : 'Custom'}</strong>
          <p>{page.description}</p>
          <button className={index === 1 ? 'primary-button' : ''} type="button" onClick={() => runAction(`Selected ${plan}`)}>
            Select
          </button>
        </article>
      ))}
    </div>
  )
}

function ContentPage({ page }: { page: PageDefinition }) {
  return (
    <section className="content-panel">
      <span className="eyebrow">{page.category}</span>
      <h2>{page.title}</h2>
      <p>{page.description}</p>
      <div className="article-grid">
        {['Overview', 'Security', 'Workflow', 'Integrations'].map((item) => (
          <article key={item}>
            <h3>{item}</h3>
            <p>Clear enterprise content section with readable spacing, actions, and support links.</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function SupportPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="two-column">
      <section className="panel">
        <h3>{page.title}</h3>
        {['Billing question', 'Integration support', 'AI report issue', 'Account access'].map((item) => (
          <details key={item}>
            <summary>{item}</summary>
            <p>Guided resolution, recommended next step, and support escalation path.</p>
          </details>
        ))}
      </section>
      <form className="form-panel">
        <label>
          Subject
          <input placeholder="How can we help?" />
        </label>
        <label>
          Details
          <textarea placeholder="Describe your request." />
        </label>
        <button className="primary-button" type="button" onClick={() => runAction('Support request created')}>
          Create ticket
        </button>
      </form>
    </div>
  )
}

function SystemPage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <section className="system-state">
      <strong>{page.title}</strong>
      <p>{page.description}</p>
      <button className="primary-button" type="button" onClick={() => runAction(page.primaryAction)}>
        {page.primaryAction}
      </button>
    </section>
  )
}

function MobilePage({ page, runAction }: { page: PageDefinition; runAction: (label: string) => void }) {
  return (
    <div className="mobile-preview-wrap">
      <section className="mobile-frame">
        <header>
          <strong>{page.title.replace('Mobile ', '')}</strong>
          <span>9:41</span>
        </header>
        <div className="mobile-card">
          <span className="eyebrow">Candidate app</span>
          <h3>{page.title}</h3>
          <p>{page.description}</p>
        </div>
        {['Applications', 'Interviews', 'Messages'].map((item) => (
          <button key={item} type="button" onClick={() => runAction(`Opened ${item}`)}>
            {item}
          </button>
        ))}
      </section>
      <section className="panel">
        <h3>Mobile UX checklist</h3>
        <p>Thumb-friendly controls, compact cards, persistent actions, readable status, and fast navigation.</p>
      </section>
    </div>
  )
}

function AnalyticsPanel({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'analytics-panel compact' : 'analytics-panel'}>
      <h3>Hiring Funnel</h3>
      {analytics.map(([label, width]) => (
        <div className="funnel-row" key={label}>
          <span>{label}</span>
          <div>
            <i style={{ width: `${width}%` }} />
          </div>
          <b>{width}%</b>
        </div>
      ))}
    </section>
  )
}

function ActivityPanel() {
  return (
    <section className="activity-panel">
      <h3>Recent Activity</h3>
      {['Resume parsed for Aarav', 'Interview scheduled with Priya', 'Offer approval pending'].map((item) => (
        <article key={item}>
          <span />
          <p>{item}</p>
        </article>
      ))}
    </section>
  )
}
