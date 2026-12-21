import TripsPage from "./pages/TripsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>✈️ Travel Expense Calculator</h1>
          <p>Estimate the cost of a trip and keep a record of past trips.</p>
        </div>
      </header>
      <main className="container">
        <TripsPage />
      </main>
    </>
  );
}
