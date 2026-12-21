import BillingPage from "./pages/BillingPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🧾 Simple Billing Application</h1>
          <p>Pick products, enter quantities and print the bill.</p>
        </div>
      </header>
      <main className="container">
        <BillingPage />
      </main>
    </>
  );
}
