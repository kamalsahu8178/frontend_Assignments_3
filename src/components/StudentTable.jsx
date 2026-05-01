// StudentTable.jsx
// Renders the <table> skeleton and maps each student to a <StudentRow>.
//
// Props:
//   students      – array of { id, name, score } objects (from App state)
//   onScoreChange – function(id, newScore) to call when a score changes

import StudentRow from './StudentRow'

function StudentTable({ students, onScoreChange }) {
  return (
    <div className="table-wrapper">
      <table className="score-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Score (0–100)</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            // Show a friendly message when there are no students yet
            <tr>
              <td colSpan="4" className="empty-state">
                No students added yet. Use the form below to add one!
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <StudentRow
                key={student.id}
                index={index + 1}         // 1-based serial number
                student={student}
                onScoreChange={onScoreChange}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable