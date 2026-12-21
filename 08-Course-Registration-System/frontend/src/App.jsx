import { useState } from "react";
import CoursesPage from "./pages/CoursesPage.jsx";
import RegistrationsPage from "./pages/RegistrationsPage.jsx";

export default function App() {
  const [tab, setTab] = useState("courses");
  const [version, setVersion] = useState(0); // bump to make the other tab reload its data
  const refresh = () => setVersion((v) => v + 1);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🎓 Course Registration System</h1>
          <p>Browse courses at the institute and register your interest.</p>
        </div>
      </header>
      <main className="container">
        <div className="tabs">
          <button className={`tab ${tab === "courses" ? "active" : ""}`} onClick={() => setTab("courses")}>Courses</button>
          <button className={`tab ${tab === "registrations" ? "active" : ""}`} onClick={() => setTab("registrations")}>Registrations</button>
        </div>
        {tab === "courses" ? <CoursesPage version={version} onChanged={refresh} /> : <RegistrationsPage version={version} onChanged={refresh} />}
      </main>
    </>
  );
}
