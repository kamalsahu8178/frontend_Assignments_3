// Header.jsx
// A simple presentational component — no props, no state.
// It only displays the app title and subtitle.

function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-badge">📋</div>
        <div>
          <h1 className="header-title">Student Scoreboard</h1>
          <p className="header-subtitle">Track, update, and manage student results in real time</p>
        </div>
      </div>
    </header>
  )
}

export default Header