import type { PageDefinition, PageKind, PageSource } from './pageTypes'

const actionByKind: Record<PageKind, [string, string]> = {
  landing: ['Launch demo', 'View features'],
  auth: ['Continue', 'Use SSO'],
  dashboard: ['Refresh metrics', 'Export summary'],
  profile: ['Save profile', 'Preview'],
  form: ['Save changes', 'Save draft'],
  listing: ['Add filter', 'Export list'],
  detail: ['Take action', 'Share'],
  candidate: ['Shortlist', 'Add note'],
  resume: ['Upload resume', 'Download report'],
  ai: ['Generate AI report', 'Compare'],
  interview: ['Start interview', 'View transcript'],
  coding: ['Run tests', 'Submit'],
  analytics: ['Export report', 'Email HR'],
  calendar: ['Schedule', 'Sync calendar'],
  messages: ['Send message', 'Use template'],
  notifications: ['Mark all read', 'Configure'],
  admin: ['Apply changes', 'Audit'],
  billing: ['Update plan', 'Download invoice'],
  content: ['Publish', 'Preview'],
  support: ['Create ticket', 'Contact support'],
  system: ['Go dashboard', 'Notify me'],
  mobile: ['Open mobile flow', 'Send test alert'],
}

export function createPage(source: PageSource): PageDefinition {
  const [primaryAction, secondaryAction] = actionByKind[source.kind]

  return {
    ...source,
    primaryAction,
    secondaryAction,
  }
}
