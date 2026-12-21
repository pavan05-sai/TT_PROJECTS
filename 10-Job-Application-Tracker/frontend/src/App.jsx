import JobsPage from "./pages/JobsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>💼 Job Application Tracker</h1>
          <p>Remember where you applied and how far each application has gone.</p>
        </div>
      </header>
      <main className="container">
        <JobsPage />
      </main>
    </>
  );
}
