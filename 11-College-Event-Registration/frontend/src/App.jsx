import EventsPage from "./pages/EventsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🎉 College Event Registration</h1>
          <p>Organisers list events; students register to attend.</p>
        </div>
      </header>
      <main className="container">
        <EventsPage />
      </main>
    </>
  );
}
