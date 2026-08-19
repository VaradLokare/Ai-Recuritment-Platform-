export type PageCategory =
  | 'Website'
  | 'Authentication'
  | 'Company / HR'
  | 'AI Features'
  | 'Candidate Portal'
  | 'Communication'
  | 'Analytics & Reports'
  | 'Admin Panel'
  | 'Billing'
  | 'Miscellaneous'
  | 'Mobile'

export type PageKind =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'profile'
  | 'form'
  | 'listing'
  | 'detail'
  | 'candidate'
  | 'resume'
  | 'ai'
  | 'interview'
  | 'coding'
  | 'analytics'
  | 'calendar'
  | 'messages'
  | 'notifications'
  | 'admin'
  | 'billing'
  | 'content'
  | 'support'
  | 'system'
  | 'mobile'

export type PageDefinition = {
  title: string
  category: PageCategory
  kind: PageKind
  description: string
  primaryAction: string
  secondaryAction: string
}

export type PageSource = Omit<PageDefinition, 'primaryAction' | 'secondaryAction'>
