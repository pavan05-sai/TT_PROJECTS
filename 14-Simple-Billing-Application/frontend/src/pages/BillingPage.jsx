import { useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { calculateBill, createProduct, fetchBills, fetchProducts, generateBill } from "../api/billingApi";
import BillView from "../components/BillView.jsx";
import Notice from "../components/Notice.jsx";

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function BillingPage() {
  const [products, setProducts] = useState([]);
  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState([]); // [{ productId, quantity }]
  const [pick, setPick] = useState({ productId: "", quantity: 1 });
  const [preview, setPreview] = useState(null);
  const [bill, setBill] = useState(null);
  const [history, setHistory] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadProducts = async () => {
    try { setProducts(await fetchProducts()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  };
  const loadHistory = () => fetchBills().then(setHistory).catch(() => {});

  useEffect(() => { loadProducts(); loadHistory(); }, []);

  // Recalculate on the backend whenever the items change.
  useEffect(() => {
    if (items.length === 0) { setPreview(null); return; }
    let cancelled = false;
    calculateBill(customer.trim() || "Customer", items)
      .then((r) => { if (!cancelled) setPreview(r); })
      .catch((err) => { if (!cancelled) setNotice({ type: "error", text: errorMessage(err) }); });
    return () => { cancelled = true; };
  }, [items]); // eslint-disable-line react-hooks/exhaustive-deps

  const addItem = () => {
    const err = {};
    if (!pick.productId) err.productId = "Choose a product";
    const q = Number(pick.quantity);
    if (!Number.isInteger(q) || q < 1) err.quantity = "Quantity must be a whole number, 1 or more";
    setErrors(err);
    if (Object.keys(err).length) return;
    const id = Number(pick.productId);
    setItems((cur) => {
      const found = cur.find((i) => i.productId === id);
      return found ? cur.map((i) => (i.productId === id ? { ...i, quantity: i.quantity + q } : i)) : [...cur, { productId: id, quantity: q }];
    });
    setPick({ productId: "", quantity: 1 });
  };

  const removeItem = (id) => setItems((cur) => cur.filter((i) => i.productId !== id));

  const generate = async () => {
    const err = {};
    if (!customer.trim()) err.customer = "Customer name is required";
    if (items.length === 0) err.items = "Add at least one item";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      const res = await generateBill(customer.trim(), items);
      setBill(res);
      setNotice({ type: "success", text: `Bill #${res.billId} generated` });
      setItems([]);
      setCustomer("");
      loadHistory();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e2) { setNotice({ type: "error", text: errorMessage(e2) }); }
    finally { setBusy(false); }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || Number(newProduct.price) <= 0) { setNotice({ type: "error", text: "Enter a product name and a price greater than 0" }); return; }
    try {
      await createProduct({ name: newProduct.name.trim(), price: Number(newProduct.price) });
      setNewProduct({ name: "", price: "" });
      setNotice({ type: "success", text: "Product added" });
      await loadProducts();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {bill && <BillView bill={bill} onClose={() => setBill(null)} />}

      <div className="two-col no-print">
        <section className="card">
          <h2>New bill</h2>
          <div className="field" style={{ marginBottom: 12 }}>
            <label htmlFor="customer">Customer name</label>
            <input id="customer" value={customer} onChange={(e) => setCustomer(e.target.value)} />
            {errors.customer && <span className="field-error">{errors.customer}</span>}
          </div>
          {loading ? <div className="loading">Loading products…</div> : (
            <div className="grid-form">
              <div className="field">
                <label htmlFor="product">Product</label>
                <select id="product" value={pick.productId} onChange={(e) => setPick({ ...pick, productId: e.target.value })}>
                  <option value="">Select product</option>
                  {products.map((p) => <option key={p.id} value={p.id}>{p.name} - {money(p.price)}</option>)}
                </select>
                {errors.productId && <span className="field-error">{errors.productId}</span>}
              </div>
              <div className="field">
                <label htmlFor="qty">Quantity</label>
                <input id="qty" type="number" min="1" step="1" value={pick.quantity} onChange={(e) => setPick({ ...pick, quantity: e.target.value })} />
                {errors.quantity && <span className="field-error">{errors.quantity}</span>}
              </div>
              <div><button type="button" className="btn" onClick={addItem}>Add item</button></div>
            </div>
          )}
          {errors.items && <span className="field-error">{errors.items}</span>}

          {preview ? (
            <div className="table-wrap" style={{ marginTop: 14 }}>
              <table style={{ minWidth: 380 }}>
                <thead><tr><th>Item</th><th className="num">Price</th><th className="num">Qty</th><th className="num">Item total</th><th /></tr></thead>
                <tbody>
                  {preview.items.map((i) => (
                    <tr key={i.productId}>
                      <td>{i.productName}</td><td className="num">{money(i.unitPrice)}</td><td className="num">{i.quantity}</td><td className="num">{money(i.itemTotal)}</td>
                      <td><button className="btn small danger" onClick={() => removeItem(i.productId)} aria-label="Remove item">✕</button></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr><td colSpan="3" className="num">Subtotal</td><td className="num">{money(preview.subtotal)}</td><td /></tr>
                  <tr><td colSpan="3" className="num">Discount ({preview.discountPercent}%)</td><td className="num">- {money(preview.discountAmount)}</td><td /></tr>
                  <tr><td colSpan="3" className="num"><strong>Final amount</strong></td><td className="num"><strong>{money(preview.finalAmount)}</strong></td><td /></tr>
                </tfoot>
              </table>
            </div>
          ) : <div className="empty">No items yet. Choose a product and click “Add item”.</div>}

          <div className="btn-row" style={{ marginTop: 14 }}>
            <button className="btn" disabled={busy || items.length === 0} onClick={generate}>Generate bill</button>
            <button className="btn secondary" disabled={items.length === 0} onClick={() => setItems([])}>Clear items</button>
          </div>
        </section>

        <div>
          <section className="card">
            <h2>Add a product</h2>
            <form onSubmit={addProduct} className="grid-form" noValidate>
              <div className="field"><label htmlFor="npn">Name</label><input id="npn" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} /></div>
              <div className="field"><label htmlFor="npp">Price (₹)</label><input id="npp" type="number" step="0.01" min="0" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} /></div>
              <div><button className="btn">Add</button></div>
            </form>
          </section>
          <section className="card">
            <h2>Recent bills</h2>
            {history.length === 0 ? <div className="empty">No bills generated yet.</div> : (
              <div className="table-wrap">
                <table style={{ minWidth: 340 }}>
                  <thead><tr><th>Bill</th><th>Customer</th><th className="num">Amount</th><th /></tr></thead>
                  <tbody>
                    {history.map((b) => (
                      <tr key={b.billId}>
                        <td>#{String(b.billId).padStart(5, "0")}</td><td>{b.customerName}</td><td className="num">{money(b.finalAmount)}</td>
                        <td><button className="btn small secondary" onClick={() => { setBill(b); window.scrollTo({ top: 0, behavior: "smooth" }); }}>View / Print</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
