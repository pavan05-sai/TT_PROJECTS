import ShopPage from "./pages/ShopPage.jsx";

export default function App() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <h1>🛒 Product Listing &amp; Shopping Cart</h1>
          <p>Browse products, choose quantities and see your total before ordering.</p>
        </div>
      </header>
      <main className="container">
        <ShopPage />
      </main>
    </>
  );
}
