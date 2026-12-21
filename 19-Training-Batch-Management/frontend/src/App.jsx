import BatchesPage from "./pages/BatchesPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🏫 Training Batch Management</h1>
          <p>Organise training batches and the students enrolled in each.</p>
        </div>
      </header>
      <main className="container">
        <BatchesPage />
      </main>
    </>
  );
}
