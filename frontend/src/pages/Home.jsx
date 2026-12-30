
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-5xl font-bold text-blue-700 mb-4">
          MedLearn AI
        </h1>

        <p className="text-lg text-slate-600 mb-8">
          Your AI-powered medical learning companion.
          Learn, understand and test your medical knowledge.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/register"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-50"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Home
