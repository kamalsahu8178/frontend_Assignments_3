import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'

// --- Initial sample data so the table isn't empty on load ---
const initialStudents = [
  { id: 1, name: 'Aisha Mehta',    score: 88 },
  { id: 2, name: 'Rohan Sharma',   score: 35 },
  { id: 3, name: 'Priya Nair',     score: 72 },
  { id: 4, name: 'Dev Kapoor',     score: 20 },
  { id: 5, name: 'Sneha Joshi',    score: 95 },
]

function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  // All student data lives here. Child components receive it via props.
  const [students, setStudents] = useState(initialStudents)

  // ── Handlers ───────────────────────────────────────────────────────────────

  // Called by StudentRow whenever a score input changes.
  // We map over students and update only the matching id.
  const handleScoreChange = (id, newScore) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, score: Number(newScore) }
          : student
      )
    )
  }

  // Called by AddStudentForm on submission.
  // Generates a unique id using Date.now() and appends the new student.
  const handleAddStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),   // simple unique id
      name,
      score: Number(score),
    }
    setStudents(prev => [...prev, newStudent])
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="app-wrapper">
      <Header />

      <main className="main-content">
        {/* Summary bar */}
        <div className="summary-bar">
          <span className="summary-item">
            Total Students: <strong>{students.length}</strong>
          </span>
          <span className="summary-item pass">
            Passed: <strong>{students.filter(s => s.score >= 40).length}</strong>
          </span>
          <span className="summary-item fail">
            Failed: <strong>{students.filter(s => s.score < 40).length}</strong>
          </span>
        </div>

        {/* Table receives student list + the score-update handler */}
        <StudentTable
          students={students}
          onScoreChange={handleScoreChange}
        />

        {/* Form receives only the add handler */}
        <AddStudentForm onAddStudent={handleAddStudent} />
      </main>
    </div>
  )
}

export default App