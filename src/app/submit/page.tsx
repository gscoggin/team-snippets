'use client'

import { useState } from 'react'

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    planned: '',
    accomplished: '',
    needsHelp: '',
    anythingElse: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch('/api/snippets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          email: '',
          name: '',
          planned: '',
          accomplished: '',
          needsHelp: '',
          anythingElse: '',
        })
      } else {
        alert('Failed to submit snippet. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting snippet:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const calculateWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold mb-4">Snippet Submitted!</h1>
          <p className="text-gray-600 mb-6">
            Your weekly snippet has been received. Thank you!
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Submit Another
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-2">Submit Your Weekly Snippet</h1>
          <p className="text-gray-600 mb-8">
            Share what you planned, what you accomplished, and what you need help with.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Your Name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="planned" className="block text-sm font-medium text-gray-700 mb-1">
                What I planned to get done *
              </label>
              <textarea
                id="planned"
                required
                rows={4}
                value={formData.planned}
                onChange={(e) => setFormData({ ...formData, planned: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Describe what you planned to accomplish this week..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {calculateWordCount(formData.planned)} words
              </p>
            </div>

            <div>
              <label htmlFor="accomplished" className="block text-sm font-medium text-gray-700 mb-1">
                What I got done *
              </label>
              <textarea
                id="accomplished"
                required
                rows={4}
                value={formData.accomplished}
                onChange={(e) => setFormData({ ...formData, accomplished: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Describe what you actually accomplished this week..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {calculateWordCount(formData.accomplished)} words
              </p>
            </div>

            <div>
              <label htmlFor="needsHelp" className="block text-sm font-medium text-gray-700 mb-1">
                What I need help with *
              </label>
              <textarea
                id="needsHelp"
                required
                rows={4}
                value={formData.needsHelp}
                onChange={(e) => setFormData({ ...formData, needsHelp: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Describe any blockers, questions, or areas where you need support..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {calculateWordCount(formData.needsHelp)} words
              </p>
            </div>

            <div>
              <label htmlFor="anythingElse" className="block text-sm font-medium text-gray-700 mb-1">
                Anything else (optional)
              </label>
              <textarea
                id="anythingElse"
                rows={3}
                value={formData.anythingElse}
                onChange={(e) => setFormData({ ...formData, anythingElse: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Any additional context, updates, or notes..."
              />
              <p className="text-sm text-gray-500 mt-1">
                {calculateWordCount(formData.anythingElse)} words
              </p>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-6 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Snippet'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}

