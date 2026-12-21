import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { calculateCart, checkout, createProduct, deleteProduct, fetchProducts } from "../api/shopApi";
import Cart from "../components/Cart.jsx";
import Notice from "../components/Notice.jsx";
import ProductForm from "../components/ProductForm.jsx";

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // [{ productId, quantity }]
  const [calc, setCalc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try { setProducts(await fetchProducts()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  // Every cart change is sent to the backend, which returns item totals and the cart total.
  useEffect(() => {
    if (cart.length === 0) { setCalc(null); return; }
    let cancelled = false;
    setCalculating(true);
    calculateCart(cart)
      .then((res) => { if (!cancelled) setCalc(res); })
      .catch((err) => { if (!cancelled) setNotice({ type: "error", text: errorMessage(err) }); })
      .finally(() => { if (!cancelled) setCalculating(false); });
    return () => { cancelled = true; };
  }, [cart]);

  const addToCart = (p) => {
    setCart((c) => {
      const found = c.find((i) => i.productId === p.id);
      if (found) return c.map((i) => (i.productId === p.id ? { ...i, quantity: Math.min(100, i.quantity + 1) } : i));
      return [...c, { productId: p.id, quantity: 1 }];
    });
  };
  const changeQty = (id, delta) =>
    setCart((c) => c.map((i) => (i.productId === id ? { ...i, quantity: i.quantity + delta } : i)).filter((i) => i.quantity > 0).map((i) => ({ ...i, quantity: Math.min(100, i.quantity) })));
  const removeItem = (id) => setCart((c) => c.filter((i) => i.productId !== id));

  const addProduct = async (data) => {
    setSaving(true);
    try {
      await createProduct(data);
      setNotice({ type: "success", text: "Product added" });
      await loadProducts();
      return true;
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
      return false;
    } finally { setSaving(false); }
  };

  const removeProduct = async (p) => {
    if (!window.confirm(`Delete product "${p.name}"?`)) return;
    try {
      await deleteProduct(p.id);
      setCart((c) => c.filter((i) => i.productId !== p.id));
      setNotice({ type: "success", text: "Product deleted" });
      await loadProducts();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const res = await checkout(cart);
      setNotice({ type: "success", text: `Order #${res.orderId} placed. Total ${money(res.cart.cartTotal)}` });
      setCart([]);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setPlacing(false); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="two-col">
        <section className="card">
          <h2>Available products</h2>
          {loading ? <div className="loading">Loading products…</div> : products.length === 0 ? (
            <div className="empty">No products yet. Add one below.</div>
          ) : (
            <div className="table-wrap">
              <table style={{ minWidth: 380 }}>
                <thead><tr><th>Product</th><th className="num">Price</th><th /></tr></thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td className="num">{money(p.price)}</td>
                      <td className="btn-row">
                        <button className="btn small" onClick={() => addToCart(p)}>Add to cart</button>
                        <button className="btn small danger" onClick={() => removeProduct(p)} aria-label="Delete product">✕</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3 style={{ marginTop: 18 }}>Add a new product</h3>
          <ProductForm onSubmit={addProduct} saving={saving} />
        </section>

        <section className="card">
          <h2>🧺 Shopping cart</h2>
          <Cart cart={cart} calc={calc} calculating={calculating} onChangeQty={changeQty} onRemove={removeItem}
            onClear={() => setCart([])} onCheckout={placeOrder} placing={placing} />
        </section>
      </div>
    </>
  );
}
