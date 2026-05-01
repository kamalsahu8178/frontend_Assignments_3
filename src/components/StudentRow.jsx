// StudentRow.jsx
// Renders a single <tr> for one student.
// The score column contains a CONTROLLED input — its value is always
// driven by React state (student.score), not the DOM.
//
// Props:
//   index         – serial number to display (1, 2, 3…)
//   student       – { id, name, score }
//   onScoreChange – function(id, newScore) forwarded from App

function StudentRow({ index, student, onScoreChange }) {
  // Determine pass/fail based on the current score
  const isPassing = student.score >= 40
  const statusLabel = isPassing ? 'Pass' : 'Fail'
  const statusClass = isPassing ? 'status-pass' : 'status-fail'

  // When the user types in the score input, notify the parent (App)
  // which will update state, which will re-render this row with the new value.
  const handleChange = (e) => {
    const value = e.target.value

    // Allow empty string while typing; clamp valid numbers to 0–100
    if (value === '') {
      onScoreChange(student.id, 0)
      return
    }

    const parsed = parseInt(value, 10)
    if (!isNaN(parsed)) {
      const clamped = Math.min(100, Math.max(0, parsed))
      onScoreChange(student.id, clamped)
    }
  }

  return (
    <tr className={isPassing ? 'row-pass' : 'row-fail'}>
      {/* Serial number */}
      <td className="cell-index">{index}</td>

      {/* Student name */}
      <td className="cell-name">{student.name}</td>

      {/* Controlled score input */}
      <td className="cell-score">
        <input
          type="number"
          className="score-input"
          value={student.score}
          min="0"
          max="100"
          onChange={handleChange}
          aria-label={`Score for ${student.name}`}
        />
      </td>

      {/* Pass / Fail badge */}
      <td className="cell-status">
        <span className={`status-badge ${statusClass}`}>
          {statusLabel}
        </span>
      </td>
    </tr>
  )
}

export default StudentRow