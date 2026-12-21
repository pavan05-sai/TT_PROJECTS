import QuizPage from "./pages/QuizPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🧠 Online Quiz Application</h1>
          <p>Answer all questions, submit, and see your score.</p>
        </div>
      </header>
      <main className="container">
        <QuizPage />
      </main>
    </>
  );
}
