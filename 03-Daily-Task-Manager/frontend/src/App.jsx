import TasksPage from "./pages/TasksPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>✅ Daily Task Manager</h1>
          <p>Plan your day and see what is pending or done.</p>
        </div>
      </header>
      <main className="container">
        <TasksPage />
      </main>
    </>
  );
}
