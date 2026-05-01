// AddStudentForm.jsx
// A CONTROLLED form with two inputs: student name and score.
// "Controlled" means each input's value is stored in local state,
// so React always knows exactly what's in the field.
//
// Props:
//   onAddStudent – function(name, score) called when the form is submitted

import { useState } from 'react'

function AddStudentForm({ onAddStudent }) {
  // Local state for the two form fields
  const [name, setName]   = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')   // validation error message

  const handleSubmit = (e) => {
    e.preventDefault()   // prevent the page from refreshing

    // ── Validation ──────────────────────────────────────────────────────
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('Please enter a student name.')
      return
    }

    const parsedScore = Number(score)

    if (score === '' || isNaN(parsedScore)) {
      setError('Please enter a valid score.')
      return
    }

    if (parsedScore < 0 || parsedScore > 100) {
      setError('Score must be between 0 and 100.')
      return
    }

    // ── All good — notify parent and reset form ─────────────────────────
    onAddStudent(trimmedName, parsedScore)

    setName('')     // clear the name field
    setScore('')    // clear the score field
    setError('')    // clear any previous error
  }

  return (
    <section className="form-section">
      <h2 className="form-title">➕ Add New Student</h2>

      <form onSubmit={handleSubmit} className="add-form" noValidate>
        {/* Name field */}
        <div className="form-group">
          <label htmlFor="student-name" className="form-label">
            Student Name
          </label>
          <input
            id="student-name"
            type="text"
            className="form-input"
            placeholder="e.g. Ananya Singh"
            value={name}                          // controlled value
            onChange={(e) => setName(e.target.value)}  // update state on every keystroke
          />
        </div>

        {/* Score field */}
        <div className="form-group">
          <label htmlFor="student-score" className="form-label">
            Score (0–100)
          </label>
          <input
            id="student-score"
            type="number"
            className="form-input"
            placeholder="e.g. 75"
            value={score}
            min="0"
            max="100"
            onChange={(e) => setScore(e.target.value)}
          />
        </div>

        {/* Validation error */}
        {error && <p className="form-error">{error}</p>}

        {/* Submit button */}
        <button type="submit" className="btn-add">
          Add Student
        </button>
      </form>
    </section>
  )
}

export default AddStudentForm