import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8">
          Team Snippets
        </h1>
        <p className="text-xl text-center mb-12 text-gray-600">
          Async progress reporting for distributed teams
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/submit"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">Submit Snippet</h2>
            <p className="text-gray-600">
              Submit your weekly progress report
            </p>
          </Link>
          
          <Link
            href="/dashboard"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">Dashboard</h2>
            <p className="text-gray-600">
              View team snippets and analytics
            </p>
          </Link>
        </div>
      </div>
    </main>
  )
}

