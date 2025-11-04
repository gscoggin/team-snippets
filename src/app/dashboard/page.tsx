'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'

interface Snippet {
  id: string
  teamMember: {
    name: string
    email: string
  }
  weekStartDate: string
  submittedAt: string
  planned: string
  accomplished: string
  needsHelp: string
  anythingElse?: string | null
}

export default function DashboardPage() {
  const [snippets, setSnippets] = useState<Snippet[]>([])
  const [missingSubmissions, setMissingSubmissions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [weekStart, setWeekStart] = useState<string>('')

  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      const response = await fetch('/api/summaries')
      const data = await response.json()
      setSnippets(data.snippets || [])
      setMissingSubmissions(data.missingSubmissions || [])
      setWeekStart(data.weekStartDate)
    } catch (error) {
      console.error('Error fetching summary:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Weekly Snippets Dashboard</h1>
          {weekStart && (
            <p className="text-gray-600">
              Week of {format(new Date(weekStart), 'MMMM d, yyyy')}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-primary-600">{snippets.length}</div>
            <div className="text-sm text-gray-600">Submissions Received</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-primary-600">
              {snippets.length + missingSubmissions.length}
            </div>
            <div className="text-sm text-gray-600">Total Team Members</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-primary-600">
              {missingSubmissions.length}
            </div>
            <div className="text-sm text-gray-600">Missing Submissions</div>
          </div>
        </div>

        {missingSubmissions.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-red-800 mb-4">
              Missing Submissions
            </h2>
            <ul className="space-y-2">
              {missingSubmissions.map((member) => (
                <li key={member.id} className="text-red-700">
                  {member.name} ({member.email})
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-6">
          {snippets.map((snippet) => (
            <div
              key={snippet.id}
              className="bg-white rounded-lg shadow p-6 border-l-4 border-primary-500"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-primary-600">
                    {snippet.teamMember.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {snippet.teamMember.email}
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  Submitted: {format(new Date(snippet.submittedAt), 'MMM d, h:mm a')}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-1">Planned:</h3>
                  <p className="text-gray-600 whitespace-pre-wrap">{snippet.planned}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-1">Accomplished:</h3>
                  <p className="text-gray-600 whitespace-pre-wrap">{snippet.accomplished}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-1">Needs Help:</h3>
                  <p className="text-gray-600 whitespace-pre-wrap">{snippet.needsHelp}</p>
                </div>
                {snippet.anythingElse && (
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-1">Anything Else:</h3>
                    <p className="text-gray-600 whitespace-pre-wrap">{snippet.anythingElse}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {snippets.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 text-lg">No snippets submitted for this week yet.</p>
          </div>
        )}
      </div>
    </main>
  )
}

