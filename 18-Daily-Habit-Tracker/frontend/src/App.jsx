import HabitsPage from "./pages/HabitsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🔥 Daily Habit Tracker</h1>
          <p>Build habits one day at a time.</p>
        </div>
      </header>
      <main className="container">
        <HabitsPage />
      </main>
    </>
  );
}
