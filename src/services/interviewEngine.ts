import type { CandidateProfile, InterviewAnswer, InterviewQuestion, InterviewReview } from '../types/interview'

const skillKeywords = [
  'react',
  'typescript',
  'javascript',
  'node',
  'python',
  'java',
  'sql',
  'aws',
  'azure',
  'docker',
  'kubernetes',
  'machine learning',
  'data',
  'api',
  'testing',
  'leadership',
  'communication',
]

const positiveSignals = [
  'built',
  'designed',
  'implemented',
  'improved',
  'led',
  'optimized',
  'deployed',
  'measured',
  'collaborated',
  'owned',
  'solved',
]

export function extractSkills(resume: string) {
  const normalizedResume = resume.toLowerCase()
  const matchedSkills = skillKeywords.filter((skill) => normalizedResume.includes(skill))

  return matchedSkills.length > 0 ? matchedSkills : ['problem solving', 'communication', 'learning agility']
}

export function createInterviewQuestions(profile: CandidateProfile): InterviewQuestion[] {
  const skills = extractSkills(profile.resume)
  const primarySkill = skills[0] ?? 'your strongest skill'
  const secondarySkill = skills[1] ?? profile.targetRole

  return [
    {
      id: 1,
      category: 'Profile',
      prompt: `Tell us about yourself and why you are interested in the ${profile.targetRole} role.`,
      focus: 'Clarity, motivation, communication, and role awareness',
    },
    {
      id: 2,
      category: 'Technical',
      prompt: `Your resume mentions ${primarySkill}. Explain one project where you used it and the technical decisions you made.`,
      focus: 'Depth of skill, decision making, and practical implementation',
    },
    {
      id: 3,
      category: 'Project',
      prompt: `Describe a difficult project from your resume. What was the challenge, what did you do, and what was the result?`,
      focus: 'Ownership, impact, problem solving, and measurable outcome',
    },
    {
      id: 4,
      category: 'Behavioral',
      prompt: `Tell us about a time you worked with a team under pressure. How did you communicate and keep progress moving?`,
      focus: 'Teamwork, maturity, accountability, and communication',
    },
    {
      id: 5,
      category: 'Role Fit',
      prompt: `How will your experience with ${secondarySkill} help you succeed in this ${profile.targetRole} position?`,
      focus: 'Role alignment, confidence, and transfer of experience',
    },
  ]
}

export function analyzeInterview(
  profile: CandidateProfile,
  questions: InterviewQuestion[],
  answers: InterviewAnswer[],
): InterviewReview {
  const resumeSkills = extractSkills(profile.resume)
  const questionReviews = questions.map((question) => {
    const answer = answers.find((item) => item.questionId === question.id)?.answer.trim() ?? ''
    const normalizedAnswer = answer.toLowerCase()
    const lengthScore = Math.min(34, Math.floor(answer.length / 18))
    const skillScore = resumeSkills.some((skill) => normalizedAnswer.includes(skill)) ? 22 : 8
    const evidenceScore = positiveSignals.some((signal) => normalizedAnswer.includes(signal)) ? 24 : 10
    const structureScore = answer.includes('.') || answer.includes(',') ? 14 : 6
    const score = Math.min(100, 18 + lengthScore + skillScore + evidenceScore + structureScore)

    return {
      questionId: question.id,
      score,
      feedback:
        score >= 78
          ? 'Strong answer with relevant evidence and clear connection to the role.'
          : score >= 58
            ? 'Good base answer, but it needs more measurable outcomes and technical detail.'
            : 'Answer is too thin. Add specific examples, decisions, tools, and results.',
    }
  })

  const overallScore = Math.round(
    questionReviews.reduce((total, item) => total + item.score, 0) / Math.max(questionReviews.length, 1),
  )

  const recommendation =
    overallScore >= 82 ? 'Strong hire' : overallScore >= 68 ? 'Hire' : overallScore >= 50 ? 'Needs review' : 'Not ready'

  return {
    overallScore,
    recommendation,
    summary: `${profile.name || 'The candidate'} shows ${overallScore >= 68 ? 'solid' : 'developing'} alignment for the ${profile.targetRole || 'selected'} role. The review is based on resume signals, answer depth, skill relevance, and evidence of real project impact.`,
    strengths: [
      `Relevant resume signals: ${resumeSkills.slice(0, 5).join(', ')}`,
      overallScore >= 68 ? 'Answers connect experience to the role.' : 'Candidate has a foundation that can be strengthened with better examples.',
      'Interview flow completed with structured question-by-question evaluation.',
    ],
    improvements: [
      'Add measurable results such as percentages, scale, users, revenue, or time saved.',
      'Explain technical tradeoffs and why specific tools or approaches were selected.',
      'Use concise STAR-style answers: situation, task, action, result.',
    ],
    questionReviews,
  }
}
