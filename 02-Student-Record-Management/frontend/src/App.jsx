import StudentsPage from "./pages/StudentsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🎓 Student Record Management</h1>
          <p>Maintain student details and marks in one place.</p>
        </div>
      </header>
      <main className="container">
        <StudentsPage />
      </main>
    </>
  );
}
