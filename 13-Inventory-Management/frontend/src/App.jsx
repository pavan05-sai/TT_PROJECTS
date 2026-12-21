import InventoryPage from "./pages/InventoryPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>📦 Inventory Management</h1>
          <p>Track products, prices and stock - and spot items that need restocking.</p>
        </div>
      </header>
      <main className="container">
        <InventoryPage />
      </main>
    </>
  );
}
