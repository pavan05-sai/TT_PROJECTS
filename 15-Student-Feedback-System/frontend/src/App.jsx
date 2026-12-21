import FeedbackPage from "./pages/FeedbackPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>⭐ Student Feedback System</h1>
          <p>Share feedback about a course or training session; trainers review the ratings.</p>
        </div>
      </header>
      <main className="container">
        <FeedbackPage />
      </main>
    </>
  );
}
