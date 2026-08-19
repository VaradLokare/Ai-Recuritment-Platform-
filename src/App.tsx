import { useState } from 'react'
import './App.css'
import { InterviewConsole } from './components/InterviewConsole'
import { ResumeAnalyzer } from './components/ResumeAnalyzer'
import { ReviewReport } from './components/ReviewReport'
import { analyzeInterview, createInterviewQuestions, extractSkills } from './services/interviewEngine'
import type { CandidateProfile, InterviewAnswer, InterviewQuestion, InterviewReview } from './types/interview'
import { loginHighlights, loginTrustItems } from './pages/auth/login'
import { registerHighlights, registerTrustItems } from './pages/auth/register'

const featureCards = [
  {
    title: 'Resume-Based AI Interviews',
    description: 'The platform reads the candidate resume and generates role-specific questions from projects, skills, and experience.',
    visual: 'network',
  },
  {
    title: 'Student Answer Analysis',
    description: 'Every answer is reviewed for clarity, technical depth, confidence, structure, and evidence of real work.',
    visual: 'assistant',
  },
  {
    title: 'Candidate Scoring',
    description: 'Recruiters receive structured scores, strengths, improvement areas, and hiring recommendations after the interview.',
    visual: 'chart',
  },
  {
    title: 'AI Interview Room',
    description: 'A professional interview console guides students question by question and keeps the experience consistent.',
    visual: 'voice',
  },
  {
    title: 'Hiring Reports',
    description: 'Generate clean review reports for HR teams, colleges, training institutes, and placement departments.',
    visual: 'bars',
  },
]

const platformStats = [
  { value: '5', label: 'interview stages' },
  { value: '100%', label: 'resume-aware questions' },
  { value: 'AI', label: 'review engine' },
]

const demoStudents = [
  {
    name: 'Priya Sharma',
    role: 'Frontend Developer',
    email: 'priya.sharma@student.edu',
    status: 'Completed',
    progress: 100,
    score: 86,
    recommendation: 'Strong hire',
    interviewDate: 'Aug 14, 2026',
    strengths: 'React, API integration, communication',
    skills: { React: 92, APIs: 88, Communication: 84, Testing: 76 },
  },
  {
    name: 'Arjun Mehta',
    role: 'Backend Developer',
    email: 'arjun.mehta@student.edu',
    status: 'In progress',
    progress: 68,
    score: 72,
    recommendation: 'Hire',
    interviewDate: 'Aug 14, 2026',
    strengths: 'Node, SQL, debugging',
    skills: { Node: 86, SQL: 82, Debugging: 74, Communication: 68 },
  },
  {
    name: 'Nisha Patel',
    role: 'Data Analyst',
    email: 'nisha.patel@student.edu',
    status: 'Review pending',
    progress: 82,
    score: 79,
    recommendation: 'Needs HR review',
    interviewDate: 'Aug 13, 2026',
    strengths: 'Python, dashboards, statistics',
    skills: { Python: 91, Statistics: 84, Dashboards: 79, Storytelling: 72 },
  },
  {
    name: 'Rahul Verma',
    role: 'AI Intern',
    email: 'rahul.verma@student.edu',
    status: 'Scheduled',
    progress: 24,
    score: 0,
    recommendation: 'Interview pending',
    interviewDate: 'Aug 15, 2026',
    strengths: 'Machine learning, Python, projects',
    skills: { Python: 78, 'Machine learning': 74, Projects: 64, Communication: 58 },
  },
]

const dashboardMetrics = [
  { value: '42', label: 'total students' },
  { value: '31', label: 'interviews completed' },
  { value: '76%', label: 'average score' },
  { value: '8', label: 'pending reviews' },
]

type JobDescription = {
  id: string
  title: string
  department: string
  experience: string
  description: string
  createdAt: string
  candidateCount: number
}

type InterviewSubmission = {
  id: string
  jobId: string
  profile: CandidateProfile
  answers: InterviewAnswer[]
  review: InterviewReview
  submittedAt: string
}

const starterJobs: JobDescription[] = [
  {
    id: 'frontend-developer-2026',
    title: 'Frontend Developer',
    department: 'Engineering',
    experience: 'Junior to Mid-level',
    description: 'Build accessible React interfaces, integrate APIs, and collaborate with product and design teams.',
    createdAt: 'Aug 18, 2026',
    candidateCount: 12,
  },
  {
    id: 'data-analyst-2026',
    title: 'Data Analyst',
    department: 'Analytics',
    experience: 'Entry level',
    description: 'Turn business data into dashboards, insights, and decisions using SQL, Python, and statistics.',
    createdAt: 'Aug 16, 2026',
    candidateCount: 8,
  },
]

function App() {
  const [activePage, setActivePage] = useState<'home' | 'login' | 'register' | 'dashboard' | 'candidate'>(() => window.location.hash.startsWith('#interview=') ? 'candidate' : 'home')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [dashboardTab, setDashboardTab] = useState('Overview')
  const [candidateSearch, setCandidateSearch] = useState('')
  const [candidateStatus, setCandidateStatus] = useState('All status')
  const [selectedCandidateEmail, setSelectedCandidateEmail] = useState(demoStudents[0].email)
  const [jobs, setJobs] = useState<JobDescription[]>(() => {
    const savedJobs = window.localStorage.getItem('apexhire-jobs')
    return savedJobs ? JSON.parse(savedJobs) as JobDescription[] : starterJobs
  })
  const [showJobForm, setShowJobForm] = useState(false)
  const [jobTitle, setJobTitle] = useState('')
  const [jobDepartment, setJobDepartment] = useState('Engineering')
  const [jobExperience, setJobExperience] = useState('Entry level')
  const [jobDescription, setJobDescription] = useState('')
  const [candidateStep, setCandidateStep] = useState<'profile' | 'interview' | 'review'>('profile')
  const [candidateProfile, setCandidateProfile] = useState<CandidateProfile>({ name: '', email: '', targetRole: '', experience: 'Student / Fresher', resume: '' })
  const [candidateQuestions, setCandidateQuestions] = useState<InterviewQuestion[]>([])
  const [candidateAnswers, setCandidateAnswers] = useState<InterviewAnswer[]>([])
  const [candidateReview, setCandidateReview] = useState<InterviewReview | null>(null)
  const [activeQuestion, setActiveQuestion] = useState(0)
  const [candidateError, setCandidateError] = useState('')
  const [submissions, setSubmissions] = useState<InterviewSubmission[]>(() => {
    const savedSubmissions = window.localStorage.getItem('apexhire-submissions')
    return savedSubmissions ? JSON.parse(savedSubmissions) as InterviewSubmission[] : []
  })

  const currentJobId = window.location.hash.startsWith('#interview=') ? window.location.hash.replace('#interview=', '') : ''
  const currentJob = jobs.find((job) => job.id === currentJobId) ?? starterJobs[0]

  const persistJobs = (nextJobs: JobDescription[]) => {
    setJobs(nextJobs)
    window.localStorage.setItem('apexhire-jobs', JSON.stringify(nextJobs))
  }

  const createJob = () => {
    if (!jobTitle.trim() || !jobDescription.trim()) return
    const newJob: JobDescription = {
      id: `${jobTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      title: jobTitle.trim(), department: jobDepartment, experience: jobExperience,
      description: jobDescription.trim(), createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), candidateCount: 0,
    }
    persistJobs([newJob, ...jobs])
    setJobTitle(''); setJobDescription(''); setShowJobForm(false)
  }

  const openInterviewLink = (jobId: string) => {
    window.location.hash = `interview=${jobId}`
    setActivePage('candidate')
  }

  const beginCandidateInterview = () => {
    if (!candidateProfile.name.trim() || !candidateProfile.email.trim() || !candidateProfile.resume.trim()) {
      setCandidateError('Add your name, email, and resume before starting the interview.')
      return
    }
    setCandidateError('')
    const profile = { ...candidateProfile, targetRole: currentJob.title, resume: `${currentJob.description} ${candidateProfile.resume}` }
    setCandidateProfile(profile)
    setCandidateQuestions(createInterviewQuestions(profile))
    setCandidateStep('interview')
  }

  const finishCandidateInterview = () => {
    const review = analyzeInterview(candidateProfile, candidateQuestions, candidateAnswers)
    const submission: InterviewSubmission = {
      id: `${currentJob.id}-${candidateProfile.email}-${Date.now()}`,
      jobId: currentJob.id,
      profile: candidateProfile,
      answers: candidateAnswers,
      review,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    }
    const nextSubmissions = [submission, ...submissions.filter((item) => item.profile.email !== candidateProfile.email || item.jobId !== currentJob.id)]
    setSubmissions(nextSubmissions)
    window.localStorage.setItem('apexhire-submissions', JSON.stringify(nextSubmissions))
    persistJobs(jobs.map((job) => job.id === currentJob.id ? { ...job, candidateCount: nextSubmissions.filter((item) => item.jobId === job.id).length } : job))
    setCandidateReview(review)
    setCandidateStep('review')
  }

  const updateCandidateAnswer = (questionId: number, answer: string) => {
    setCandidateAnswers((current) => [...current.filter((item) => item.questionId !== questionId), { questionId, answer }])
  }

  if (activePage === 'candidate') {
    return (
      <main className="quantix-page candidate-page">
        <nav className="site-nav" aria-label="Candidate interview navigation">
          <button className="brand brand-button" type="button" onClick={() => { window.location.hash = ''; setActivePage('home') }}>
            <span className="brand-icon">A</span><span>ApexHire AI</span>
          </button>
          <span className="candidate-job-label">{currentJob.title} · {currentJob.department}</span>
        </nav>
        <section className="candidate-flow">
          <header className="candidate-flow-header">
            <span className="hero-badge">Private AI interview</span>
            <h1>{candidateStep === 'review' ? 'Your interview analysis is ready.' : `Interview for ${currentJob.title}`}</h1>
            <p>{candidateStep === 'profile' ? currentJob.description : 'Answer naturally. Every response is evaluated for clarity, technical depth, evidence, and role fit.'}</p>
            <div className="candidate-steps"><span className={candidateStep === 'profile' ? 'active' : ''}>1 Profile</span><span className={candidateStep === 'interview' ? 'active' : ''}>2 AI interview</span><span className={candidateStep === 'review' ? 'active' : ''}>3 Analysis</span></div>
          </header>
          {candidateStep === 'profile' && <><ResumeAnalyzer profile={candidateProfile} skills={extractSkills(`${currentJob.description} ${candidateProfile.resume}`)} onProfileChange={setCandidateProfile} onGenerateInterview={beginCandidateInterview} />{candidateError && <p className="candidate-form-error">{candidateError}</p>}</>}
          {candidateStep === 'interview' && <InterviewConsole questions={candidateQuestions} activeQuestion={activeQuestion} answers={candidateAnswers} onAnswerChange={updateCandidateAnswer} onActiveQuestionChange={setActiveQuestion} onFinish={finishCandidateInterview} />}
          {candidateStep === 'review' && candidateReview && <ReviewReport review={candidateReview} questions={candidateQuestions} onRestart={() => { setCandidateStep('profile'); setCandidateAnswers([]); setCandidateReview(null) }} />}
        </section>
      </main>
    )
  }

  const handleLogin = () => {
    if (loginEmail.trim().toLowerCase() === 'shrilokare20@gmail.com' && loginPassword === 'Varad@20') {
      setLoginError('')
      setActivePage('dashboard')
      return
    }

    setLoginError('Invalid credentials. Use shrilokare20@gmail.com and Varad@20.')
  }

  if (activePage === 'dashboard') {
    const submittedCandidates = submissions.map((submission) => ({
      name: submission.profile.name,
      role: submission.profile.targetRole,
      email: submission.profile.email,
      status: 'Completed',
      progress: 100,
      score: submission.review.overallScore,
      recommendation: submission.review.recommendation,
      interviewDate: submission.submittedAt,
      strengths: submission.review.strengths[0] ?? 'Interview completed',
      skills: Object.fromEntries(extractSkills(submission.profile.resume).slice(0, 4).map((skill, index) => [skill, Math.min(98, submission.review.overallScore + 4 - index * 3)])),
      submission,
    }))
    const dashboardCandidates = [...submittedCandidates, ...demoStudents]
    const filteredStudents = dashboardCandidates.filter((student) => {
      const matchesSearch = `${student.name} ${student.role} ${student.email}`.toLowerCase().includes(candidateSearch.toLowerCase())
      const matchesStatus = candidateStatus === 'All status' || student.status === candidateStatus
      return matchesSearch && matchesStatus
    })
    const selectedCandidate = dashboardCandidates.find((student) => student.email === selectedCandidateEmail) ?? dashboardCandidates[0]
    const selectedSubmission = 'submission' in selectedCandidate ? selectedCandidate.submission : undefined

    return (
      <main className="quantix-page dashboard-page">
        <nav className="dashboard-nav" aria-label="HR dashboard navigation">
          <button className="brand brand-button" type="button" onClick={() => setActivePage('home')}>
            <span className="brand-icon">A</span>
            <span>ApexHire AI</span>
          </button>
          <div className="dashboard-nav-actions">
            <span className="workspace-status"><i /> Live HR workspace</span>
            <button className="login-button" type="button" onClick={() => setActivePage('home')}>
              Logout
            </button>
          </div>
        </nav>

        <section className="dashboard-shell">
          <aside className="hr-sidebar">
            <span className="section-kicker">HR Admin</span>
            {['Overview', 'Students', 'Interviews', 'Reports'].map((tab) => (
              <button className={dashboardTab === tab ? 'active' : ''} key={tab} type="button" onClick={() => setDashboardTab(tab)}>
                <span className="sidebar-icon">{tab.charAt(0)}</span>{tab}
              </button>
            ))}
            <div className="sidebar-summary">
              <strong>Recruitment pulse</strong>
              <span>Updated just now</span>
              <p>Monitor candidate readiness, skill signals, and AI recommendations in one workspace.</p>
            </div>
          </aside>

          <div className="hr-main">
            <header className="dashboard-hero">
              <div>
                <span className="hero-badge">HR interview monitoring</span>
                <h1>{dashboardTab === 'Overview' ? 'Candidate intelligence, at a glance.' : `${dashboardTab} workspace.`}</h1>
                <p>
                  Track candidate readiness, interview status, AI score, skill levels, and hiring actions from one professional workspace.
                </p>
              </div>
              <div className="dashboard-glow-card">
                <span>Team readiness</span>
                <strong>78%</strong>
                <p>Average skill confidence across the active candidate pipeline.</p>
              </div>
            </header>

            <section className="dashboard-metrics" aria-label="HR dashboard metrics">
              {dashboardMetrics.map((metric) => (
                <article key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              ))}
            </section>

            <section className="jobs-panel">
              <div className="jobs-heading">
                <div className="panel-title">
                  <span>Hiring workspace</span>
                  <strong>Job descriptions & interview links</strong>
                  <p>Create structured roles, share a private interview link, and manage every candidate pipeline from one place.</p>
                </div>
                <button className="primary-dashboard-button" type="button" onClick={() => setShowJobForm((visible) => !visible)}>{showJobForm ? 'Close form' : '+ Create job'}</button>
              </div>
              <div className="jobs-overview-strip">
                <div><strong>{jobs.length}</strong><span>open job roles</span></div>
                <div><strong>{jobs.reduce((total, job) => total + job.candidateCount, 0)}</strong><span>candidate applications</span></div>
                <div><strong>{jobs.filter((job) => job.candidateCount > 0).length}</strong><span>roles with activity</span></div>
                <div className="jobs-filter-note"><span>Workspace view</span><strong>All active roles</strong></div>
              </div>
              {showJobForm && <form className="job-form" onSubmit={(event) => { event.preventDefault(); createJob() }}>
                <label>Job title<input value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} placeholder="e.g. Product Designer" required /></label>
                <label>Department<input value={jobDepartment} onChange={(event) => setJobDepartment(event.target.value)} placeholder="e.g. Design" /></label>
                <label>Experience<select value={jobExperience} onChange={(event) => setJobExperience(event.target.value)}><option>Entry level</option><option>Junior to Mid-level</option><option>Senior</option></select></label>
                <label className="job-description-field">Job description<textarea value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} placeholder="Add responsibilities, required skills, outcomes, and what the AI should evaluate..." required /></label>
                <button className="primary-dashboard-button" type="submit">Create interview link</button>
              </form>}
              <div className="job-list">
                {jobs.map((job) => <article className="job-card" key={job.id}>
                  <div className="job-card-title"><span className="job-mark">{job.title.charAt(0)}</span><div><div className="job-title-line"><h3>{job.title}</h3><span className="job-status">Active</span></div><p>{job.department} · {job.experience}</p></div><button className="job-menu" type="button" aria-label={`Delete ${job.title}`} onClick={() => persistJobs(jobs.filter((item) => item.id !== job.id))}>...</button></div>
                  <div className="job-section-label">Role brief</div>
                  <p className="job-description">{job.description}</p>
                  <div className="job-card-meta"><div><strong>{job.candidateCount}</strong><span>candidates</span></div><div><strong>{job.candidateCount ? 'Active' : 'Ready'}</strong><span>pipeline</span></div><div><strong>{job.createdAt}</strong><span>created</span></div></div>
                  <div className="job-link-block"><span>Candidate interview link</span><code>{window.location.origin}{window.location.pathname}#interview={job.id}</code></div>
                  <div className="job-card-actions"><button type="button" onClick={() => openInterviewLink(job.id)}>Open interview</button><button type="button" onClick={() => { navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}#interview=${job.id}`) }}>Copy link</button></div>
                </article>)}
              </div>
            </section>

            <section className="dashboard-toolbar" aria-label="Candidate filters">
              <label className="dashboard-search">
                <span>Search</span>
                <input value={candidateSearch} onChange={(event) => setCandidateSearch(event.target.value)} placeholder="Search candidates or roles" />
              </label>
              <label className="status-filter">
                <span>Status</span>
                <select value={candidateStatus} onChange={(event) => setCandidateStatus(event.target.value)}>
                  <option>All status</option><option>Completed</option><option>In progress</option><option>Review pending</option><option>Scheduled</option>
                </select>
              </label>
              <button className="export-button" type="button">Export report</button>
            </section>

            <section className="dashboard-grid">
              <article className="dashboard-panel progress-panel">
                <div className="panel-title">
                  <span>Candidate pipeline</span>
                  <strong>{filteredStudents.length} matching candidates</strong>
                </div>
                {filteredStudents.map((student) => (
                  <button className={`progress-row ${student.email === selectedCandidate.email ? 'selected' : ''}`} key={student.email} type="button" onClick={() => setSelectedCandidateEmail(student.email)}>
                    <div>
                      <strong>{student.name}</strong>
                      <span>{student.status}</span>
                    </div>
                    <div className="progress-track">
                      <i style={{ width: `${student.progress}%` }} />
                    </div>
                    <b>{student.progress}%</b>
                  </button>
                ))}
                {filteredStudents.length === 0 && <p className="empty-state">No candidates match these filters.</p>}
              </article>

              <article className="dashboard-panel candidate-detail">
                <div className="panel-title">
                  <span>Selected candidate</span>
                  <strong>AI skill profile</strong>
                </div>
                <div className="candidate-detail-head">
                  <div className="candidate-avatar">{selectedCandidate.name.charAt(0)}</div>
                  <div><h3>{selectedCandidate.name}</h3><span>{selectedCandidate.role} · {selectedCandidate.email}</span></div>
                  <strong className="detail-score">{selectedCandidate.score || '--'}<small>{selectedCandidate.score ? '/100' : ' pending'}</small></strong>
                </div>
                <div className="skill-list">
                  {Object.entries(selectedCandidate.skills).map(([skill, level]) => (
                    <div className="skill-row" key={skill}>
                      <div><span>{skill}</span><b>{level}%</b></div>
                      <div className="skill-track"><i style={{ width: `${level}%` }} /></div>
                    </div>
                  ))}
                </div>
                {selectedSubmission && <div className="dashboard-review-summary"><span>AI recommendation: {selectedSubmission.review.recommendation}</span><p>{selectedSubmission.review.summary}</p></div>}
                <div className="detail-actions"><button type="button">View full profile</button><button type="button">Add review note</button></div>
              </article>
            </section>

            <section className="students-panel">
              <div className="panel-title">
                <span>Student details</span>
                <strong>All interview records</strong>
              </div>

              <div className="student-table">
                <div className="table-head">
                  <span>Student</span>
                  <span>Role</span>
                  <span>Progress</span>
                  <span>Score</span>
                  <span>Recommendation</span>
                </div>

                {filteredStudents.map((student) => (
                  <article key={student.email}>
                    <div>
                      <strong>{student.name}</strong>
                      <small>{student.email}</small>
                    </div>
                    <span>{student.role}</span>
                    <span>{student.status} · {student.progress}%</span>
                    <b>{student.score > 0 ? `${student.score}/100` : 'Pending'}</b>
                    <span>{student.recommendation}</span>
                    <button type="button" onClick={() => setSelectedCandidateEmail(student.email)}>Review</button>
                  </article>
                ))}
              </div>
            </section>

            <section className="students-card-grid">
              {demoStudents.map((student) => (
                <article className="student-card" key={student.email}>
                  <div className="student-avatar">{student.name.charAt(0)}</div>
                  <div>
                    <span>{student.interviewDate}</span>
                    <h3>{student.name}</h3>
                    <p>{student.role}</p>
                  </div>
                  <div className="student-card-footer">
                    <span>{student.strengths}</span>
                    <strong>{student.score > 0 ? `${student.score}%` : 'Scheduled'}</strong>
                  </div>
                </article>
              ))}
            </section>
          </div>
        </section>
      </main>
    )
  }

  if (activePage === 'login') {
    return (
      <main className="quantix-page login-page">
        <nav className="site-nav" aria-label="Login navigation">
          <button className="brand brand-button" type="button" onClick={() => setActivePage('home')}>
            <span className="brand-icon">A</span>
            <span>ApexHire AI</span>
          </button>
          <button className="login-button" type="button" onClick={() => setActivePage('home')}>
            Back to Home
          </button>
        </nav>

        <section className="login-hero" aria-labelledby="login-page-heading">
          <div className="login-copy">
            <span className="hero-badge">Secure AI recruitment workspace</span>
            <h1 id="login-page-heading">Login to manage AI interviews and candidate reviews.</h1>
            <p>
              Enter your recruiter workspace to review resumes, launch AI-driven interviews, analyse student answers,
              and generate professional hiring reports for every candidate.
            </p>

            <div className="login-trust-row">
              {loginTrustItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="login-highlight-grid">
              {loginHighlights.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <form className="auth-panel">
            <div>
              <span className="section-kicker">Workspace Login</span>
              <h2>Welcome back</h2>
              <p>Sign in to continue your AI interview workflow.</p>
            </div>

            <label>
              Work email
              <input
                type="email"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                placeholder="varad@gmail.com"
                autoComplete="email"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                placeholder="Varad123"
                autoComplete="current-password"
              />
            </label>

            <div className="auth-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#reset">Forgot password?</a>
            </div>

            {loginError && <p className="auth-error">{loginError}</p>}

            <button type="button" onClick={handleLogin}>Login to HR Dashboard</button>
            <button className="sso-button" type="button">Continue with Company SSO</button>
          </form>
        </section>
      </main>
    )
  }

  if (activePage === 'register') {
    return (
      <main className="quantix-page login-page">
        <nav className="site-nav" aria-label="Registration navigation">
          <button className="brand brand-button" type="button" onClick={() => setActivePage('home')}>
            <span className="brand-icon">A</span>
            <span>ApexHire AI</span>
          </button>
          <div className="nav-actions">
            <button className="login-button" type="button" onClick={() => setActivePage('login')}>
              Login
            </button>
            <button className="login-button" type="button" onClick={() => setActivePage('home')}>
              Back to Home
            </button>
          </div>
        </nav>

        <section className="login-hero register-hero" aria-labelledby="register-page-heading">
          <div className="login-copy">
            <span className="hero-badge">Start your AI recruitment workspace</span>
            <h1 id="register-page-heading">Create an account for resume-aware AI interviews.</h1>
            <p>
              Register your organization to manage candidate resumes, generate AI interview questions,
              capture student answers, and produce professional review reports from one secure platform.
            </p>

            <div className="login-trust-row">
              {registerTrustItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="login-highlight-grid">
              {registerHighlights.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <form className="auth-panel register-panel">
            <div>
              <span className="section-kicker">Create Account</span>
              <h2>Get started</h2>
              <p>Set up your AI interview workspace in minutes.</p>
            </div>

            <label>
              Full name
              <input type="text" placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Work email
              <input type="email" placeholder="hr@company.com" autoComplete="email" />
            </label>
            <label>
              Organization name
              <input type="text" placeholder="Company, college, or institute" autoComplete="organization" />
            </label>
            <label>
              Password
              <input type="password" placeholder="Create password" autoComplete="new-password" />
            </label>

            <div className="auth-options">
              <label>
                <input type="checkbox" />
                I agree to secure workspace terms
              </label>
            </div>

            <button type="button">Create Workspace</button>
            <button className="sso-button" type="button" onClick={() => setActivePage('login')}>
              Already have an account? Login
            </button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <main className="quantix-page">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="ApexHire AI home">
          <span className="brand-icon">A</span>
          <span>ApexHire AI</span>
        </a>

        <div className="nav-pill">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#reports">Reports</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button className="login-button" type="button" onClick={() => setActivePage('login')}>
            Login
          </button>
          <button className="contact-button" type="button" onClick={() => setActivePage('register')}>
            Get Started
          </button>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-orbit" />
        <span className="hero-badge">AI interview platform for recruitment</span>
        <h1>Conduct Smarter Interviews Using Resume-Aware AI</h1>
        <p>
          A professional platform where AI studies a candidate resume, asks personalized interview questions,
          analyses student answers, and delivers a clear hiring review for recruiters and placement teams.
        </p>
        <div className="hero-actions">
          <button className="primary-action" type="button" onClick={() => setActivePage('register')}>
            Get Started
          </button>
          <a className="secondary-action" href="#dashboard">View Demo</a>
        </div>
      </section>

      <section className="dashboard-preview" id="dashboard" aria-label="AI interview dashboard preview">
        <div className="preview-topbar">
          <div className="mini-brand">
            <span className="brand-icon">A</span>
            <strong>ApexHire</strong>
          </div>
          <div className="search-box">Search candidate, role, report</div>
          <div className="candidate-chip">Hi Recruiter</div>
        </div>

        <div className="preview-layout">
          <aside className="preview-sidebar">
            <span className="active-dot" />
            <span />
            <span />
          </aside>

          <div className="preview-main">
            <div className="preview-heading">
              <span>AI Interview Dashboard</span>
              <strong>Frontend Developer Evaluation</strong>
            </div>

            <div className="preview-tabs">
              <span className="active">Resume</span>
              <span>Questions</span>
              <span>Answers</span>
              <span>Review</span>
            </div>

            <div className="preview-content">
              <div className="score-panel">
                <span>Candidate score</span>
                <strong>86%</strong>
                <p>Strong fit based on resume signals, answer quality, project explanation, and role alignment.</p>
              </div>

              <div className="interview-bars" aria-label="Interview score chart">
                {[48, 64, 58, 82, 70, 76].map((height, index) => (
                  <i style={{ height: `${height}%` }} key={index} />
                ))}
              </div>

              <div className="answer-card">
                <span>AI question</span>
                <strong>Explain one project from your resume where you used React and APIs.</strong>
                <p>Review: clear technical explanation with good ownership, needs more measurable impact.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trusted-row" aria-label="Suitable for organizations">
        <span>Designed for professional hiring workflows</span>
        <div>
          <b>Companies</b>
          <b>HR Teams</b>
          <b>Colleges</b>
          <b>Bootcamps</b>
          <b>Placement Cells</b>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-kicker">Functions</span>
          <h2>Everything needed to interview, analyse, and review candidates professionally.</h2>
          <p>
            ApexHire AI supports the complete flow from resume understanding to structured interview feedback,
            helping teams make faster and more consistent hiring decisions.
          </p>
        </div>

        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article className={`feature-card ${feature.visual}`} key={feature.title}>
              <div className="feature-visual">
                <span />
                <i />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>

        <button className="feature-button" type="button" onClick={() => setActivePage('register')}>
          Start Registration
        </button>
      </section>

      <section className="report-section" id="reports">
        <div>
          <span className="section-kicker">Review Output</span>
          <h2>Clear reports for every candidate interview.</h2>
          <p>
            Each completed interview can include a final score, recommendation, question-wise feedback,
            communication quality, technical depth, strengths, and improvement guidance.
          </p>
        </div>

        <div className="stats-grid">
          {platformStats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="login-section" id="login" aria-labelledby="login-heading">
        <div>
          <span className="section-kicker">Secure Access</span>
          <h2 id="login-heading">Login to your interview workspace.</h2>
          <p>
            Recruiters, HR teams, and placement coordinators can access candidate interviews,
            resume analysis, student answers, and AI review reports from one professional dashboard.
          </p>
        </div>
        <form className="login-card">
          <label>
            Work email
            <input type="email" placeholder="shrilokare20@gmail.com" autoComplete="email" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter password" autoComplete="current-password" />
          </label>
          <button type="button">Login</button>
        </form>
      </section>

      <footer className="footer-section" id="contact">
        <div>
          <strong>ApexHire AI</strong>
          <span>AI resume interviews, student answer analysis, candidate scoring, and professional hiring reports.</span>
        </div>
        <a href="mailto:contact@apexhire.ai">contact@apexhire.ai</a>
      </footer>
    </main>
  )
}

export default App
