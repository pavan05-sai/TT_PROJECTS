import ContactsPage from "./pages/ContactsPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>📒 Contact Management</h1>
          <p>Your digital contact book - save, find and update contacts.</p>
        </div>
      </header>
      <main className="container">
        <ContactsPage />
      </main>
    </>
  );
}
