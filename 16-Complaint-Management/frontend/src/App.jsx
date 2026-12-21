import ComplaintsPage from "./pages/ComplaintsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>📢 Complaint Management System</h1>
          <p>Raise a complaint, get an ID and check whether it is open or resolved.</p>
        </div>
      </header>
      <main className="container">
        <ComplaintsPage />
      </main>
    </>
  );
}
