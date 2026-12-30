import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Dashboard() {
    const navigate = useNavigate()

const handleLogout = async () => {
  const { error } = await supabase.auth.signOut()

  if (error) {
    console.error('Logout error:', error.message)
    return
  }

  navigate('/login')
}
  const { user } = useAuth()

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">
          MedLearn AI
        </h1>

        <button
  onClick={handleLogout}
  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 mb-6"
>
  Logout
</button>

        <p className="text-slate-600 mb-8">
          Welcome, {user?.user_metadata?.full_name || 'Student'}!
        </p>

        <h2 className="text-2xl font-semibold mb-6">
          Your Learning Dashboard
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              Medical Q&A
            </h3>
            <p className="text-slate-600">
              Ask questions and understand medical concepts.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              Study Materials
            </h3>
            <p className="text-slate-600">
              Upload and simplify your lecture notes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              Quiz Generator
            </h3>
            <p className="text-slate-600">
              Generate quizzes to test your knowledge.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              Flashcards
            </h3>
            <p className="text-slate-600">
              Create flashcards for effective revision.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Dashboard