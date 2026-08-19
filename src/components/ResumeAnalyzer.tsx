import type { CandidateProfile } from '../types/interview'

type ResumeAnalyzerProps = {
  profile: CandidateProfile
  skills: string[]
  onProfileChange: (profile: CandidateProfile) => void
  onGenerateInterview: () => void
}

export function ResumeAnalyzer({ profile, skills, onProfileChange, onGenerateInterview }: ResumeAnalyzerProps) {
  const updateField = (field: keyof CandidateProfile, value: string) => {
    onProfileChange({ ...profile, [field]: value })
  }

  return (
    <section className="panel resume-panel">
      <div className="panel-heading">
        <span className="eyebrow">Step 1</span>
        <h2>Upload resume context and create the AI interview.</h2>
        <p>
          Paste the candidate resume, choose the target role, and the platform will generate personalized
          interview questions from the resume signals.
        </p>
      </div>

      <div className="resume-layout">
        <form className="candidate-form">
          <label>
            Candidate name
            <input
              value={profile.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Example: Priya Sharma"
            />
          </label>
          <label>
            Candidate email
            <input
              type="email"
              value={profile.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Target role
            <input
              value={profile.targetRole}
              onChange={(event) => updateField('targetRole', event.target.value)}
              placeholder="Example: Frontend Developer"
            />
          </label>
          <label>
            Experience level
            <select value={profile.experience} onChange={(event) => updateField('experience', event.target.value)}>
              <option>Student / Fresher</option>
              <option>Junior</option>
              <option>Mid-level</option>
              <option>Senior</option>
            </select>
          </label>
          <label className="full-span">
            Resume text
            <textarea
              value={profile.resume}
              onChange={(event) => updateField('resume', event.target.value)}
              placeholder="Paste education, skills, internships, projects, achievements, and experience here..."
            />
          </label>
          <button type="button" onClick={onGenerateInterview}>
            Generate AI interview
          </button>
        </form>

        <aside className="insight-card">
          <span className="eyebrow">Resume intelligence</span>
          <h3>Detected skill signals</h3>
          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <div className="readiness-meter">
            <strong>{Math.min(98, 42 + skills.length * 7)}%</strong>
            <span>profile readiness</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
