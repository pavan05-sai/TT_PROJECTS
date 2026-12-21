import AttendancePage from "./pages/AttendancePage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>📝 Student Attendance Tracker</h1>
          <p>Pick a date, mark each student Present or Absent and see the totals.</p>
        </div>
      </header>
      <main className="container">
        <AttendancePage />
      </main>
    </>
  );
}
