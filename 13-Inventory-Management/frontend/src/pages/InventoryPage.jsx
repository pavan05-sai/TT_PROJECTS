import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createProduct, deleteProduct, fetchProducts, fetchSummary, updateProduct, updateStock } from "../api/productApi";
import Notice from "../components/Notice.jsx";
import ProductForm from "../components/ProductForm.jsx";

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function InventoryPage() {
  const [products, setProducts] = useState([]);
  const [summary, setSummary] = useState({ totalProducts: 0, lowStockProducts: 0, lowStockThreshold: 5, totalStockValue: 0 });
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchProducts(applied, lowOnly), fetchSummary()]);
      setProducts(list);
      setSummary(sum);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [applied, lowOnly]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateProduct(editing.id, data);
        setNotice({ type: "success", text: "Product updated" });
        setEditing(null);
      } else {
        await createProduct(data);
        setNotice({ type: "success", text: "Product added" });
      }
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const adjust = async (p, delta) => {
    const next = p.quantity + delta;
    if (next < 0) { setNotice({ type: "error", text: "Stock cannot go below zero" }); return; }
    try { await updateStock(p.id, next); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete ${p.name} (${p.productId})?`)) return;
    try {
      await deleteProduct(p.id);
      setNotice({ type: "success", text: "Product deleted" });
      if (editing?.id === p.id) setEditing(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Products</div><div className="value">{summary.totalProducts}</div></div>
        <div className="stat"><div className="label">Low stock (&lt; {summary.lowStockThreshold})</div><div className="value" style={{ color: summary.lowStockProducts ? "var(--bad)" : undefined }}>{summary.lowStockProducts}</div></div>
        <div className="stat"><div className="label">Stock value</div><div className="value">{money(summary.totalStockValue)}</div></div>
      </div>

      {summary.lowStockProducts > 0 && (
        <div className="notice error" role="alert">⚠ {summary.lowStockProducts} product(s) have fewer than {summary.lowStockThreshold} items left - please restock.</div>
      )}

      <section className="card">
        <h2>{editing ? "Edit product" : "Add product"}</h2>
        <ProductForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <form className="toolbar" onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()); }}>
          <h2 style={{ margin: 0 }}>Products</h2>
          <span className="spacer" />
          <input placeholder="Search by name or product ID" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn">Search</button>
          <label className="muted"><input type="checkbox" style={{ width: "auto" }} checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} /> Low stock only</label>
          {applied && <button type="button" className="btn secondary" onClick={() => { setQuery(""); setApplied(""); }}>Clear</button>}
        </form>
        {loading ? <div className="loading">Loading products…</div> : products.length === 0 ? (
          <div className="empty">{applied || lowOnly ? "No products match your search." : "No products yet. Add the first product above."}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Product ID</th><th>Name</th><th className="num">Price</th><th className="num">In stock</th><th>Stock level</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className={p.lowStock ? "row-low" : ""}>
                    <td><strong>{p.productId}</strong></td><td>{p.name}</td><td className="num">{money(p.price)}</td>
                    <td className="num"><strong>{p.quantity}</strong></td>
                    <td>{p.quantity === 0 ? <span className="badge red">Out of stock</span> : p.lowStock ? <span className="badge amber">⚠ Low stock</span> : <span className="badge green">OK</span>}</td>
                    <td className="btn-row">
                      <button className="btn small secondary" onClick={() => adjust(p, -1)} aria-label="Reduce stock by one">−1</button>
                      <button className="btn small secondary" onClick={() => adjust(p, 1)} aria-label="Increase stock by one">+1</button>
                      <button className="btn small secondary" onClick={() => { setEditing(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(p)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
