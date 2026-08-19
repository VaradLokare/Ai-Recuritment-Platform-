export type CandidateProfile = {
  name: string
  email: string
  targetRole: string
  experience: string
  resume: string
}

export type InterviewQuestion = {
  id: number
  category: 'Profile' | 'Technical' | 'Project' | 'Behavioral' | 'Role Fit'
  prompt: string
  focus: string
}

export type InterviewAnswer = {
  questionId: number
  answer: string
}

export type InterviewReview = {
  overallScore: number
  recommendation: 'Strong hire' | 'Hire' | 'Needs review' | 'Not ready'
  summary: string
  strengths: string[]
  improvements: string[]
  questionReviews: {
    questionId: number
    score: number
    feedback: string
  }[]
}
