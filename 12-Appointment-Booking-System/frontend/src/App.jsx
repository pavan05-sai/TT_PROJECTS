import AppointmentsPage from "./pages/AppointmentsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>📅 Appointment Booking System</h1>
          <p>Request a time slot - staff can review, edit and cancel appointments.</p>
        </div>
      </header>
      <main className="container">
        <AppointmentsPage />
      </main>
    </>
  );
}
