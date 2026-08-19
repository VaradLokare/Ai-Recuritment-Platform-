import { createPage } from '../createPage'

export const loginHighlights = [
  {
    title: 'Resume-aware AI interviews',
    description: 'Access candidate resumes, generated interview questions, answer analysis, and review reports in one secure workspace.',
  },
  {
    title: 'Role-based hiring access',
    description: 'Built for recruiters, HR managers, placement teams, and interview coordinators with professional workflows.',
  },
  {
    title: 'Structured candidate reviews',
    description: 'View interview scores, strengths, improvement areas, and final hiring recommendations after every assessment.',
  },
]

export const loginTrustItems = ['Secure workspace', 'AI interview reports', 'Candidate scoring', 'Team-ready access']

export default createPage({
  title: 'Login',
  category: 'Authentication',
  kind: 'auth',
  description: 'Premium secure login for recruiters, HR teams, and placement coordinators using ApexHire AI.',
})
