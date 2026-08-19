import { createPage } from '../createPage'

export const registerHighlights = [
  {
    title: 'Create your hiring workspace',
    description: 'Set up your company, college, or placement team workspace for AI-powered candidate interviews.',
  },
  {
    title: 'Start with resume intelligence',
    description: 'Upload resumes, detect skills, generate interview questions, and keep every assessment structured.',
  },
  {
    title: 'Invite your recruitment team',
    description: 'Prepare secure access for HR users, interviewers, placement coordinators, and review managers.',
  },
]

export const registerTrustItems = ['Company setup', 'Team onboarding', 'AI interview tools', 'Review reports']

export default createPage({
  title: 'Register',
  category: 'Authentication',
  kind: 'auth',
  description: 'Professional registration for organizations starting with ApexHire AI recruitment automation.',
})
