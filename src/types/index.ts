export interface SnippetSubmission {
  planned: string
  accomplished: string
  needsHelp: string
  anythingElse?: string
}

export interface TeamMember {
  id: string
  email: string
  name: string
  isActive: boolean
}

export interface WeeklySnippet {
  id: string
  teamMemberId: string
  teamMember: TeamMember
  weekStartDate: Date
  submittedAt: Date
  planned: string
  accomplished: string
  needsHelp: string
  anythingElse?: string | null
  wordCount: number
  submittedLate: boolean
}

export interface WeeklySummary {
  weekStartDate: Date
  snippets: WeeklySnippet[]
  missingSubmissions: TeamMember[]
  totalSubmissions: number
  totalMembers: number
  onTimeRate: number
}

export interface AnalyticsData {
  weekStartDate: Date
  totalMembers: number
  submissionsReceived: number
  submissionsOnTime: number
  averageWordCount: number
  helpRequestCount: number
  commonThemes: string[]
  topAccomplishments: string[]
}

