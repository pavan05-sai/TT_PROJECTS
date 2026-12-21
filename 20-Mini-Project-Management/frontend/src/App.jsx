import ProjectsPage from "./pages/ProjectsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🗂️ Mini Project Management</h1>
          <p>Record your software projects, track progress and watch deadlines.</p>
        </div>
      </header>
      <main className="container">
        <ProjectsPage />
      </main>
    </>
  );
}
