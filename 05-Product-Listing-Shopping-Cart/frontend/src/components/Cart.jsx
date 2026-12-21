const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Cart({ cart, calc, calculating, onChangeQty, onRemove, onClear, onCheckout, placing }) {
  if (cart.length === 0) return <div className="empty">Your cart is empty. Add a product from the list.</div>;
  return (
    <>
      <div className="table-wrap">
        <table style={{ minWidth: 420 }}>
          <thead><tr><th>Item</th><th className="num">Price</th><th>Quantity</th><th className="num">Item total</th><th /></tr></thead>
          <tbody>
            {(calc?.lines || []).map((l) => (
              <tr key={l.productId}>
                <td>{l.name}</td>
                <td className="num">{money(l.price)}</td>
                <td>
                  <div className="btn-row">
                    <button className="btn small secondary" onClick={() => onChangeQty(l.productId, -1)} aria-label="Decrease">−</button>
                    <strong>{l.quantity}</strong>
                    <button className="btn small secondary" onClick={() => onChangeQty(l.productId, 1)} aria-label="Increase">+</button>
                  </div>
                </td>
                <td className="num">{money(l.lineTotal)}</td>
                <td><button className="btn small danger" onClick={() => onRemove(l.productId)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="toolbar" style={{ marginTop: 12 }}>
        <div>
          <div className="muted">{calc?.totalItems ?? 0} item(s)</div>
          <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>Cart total: {calculating ? "…" : money(calc?.cartTotal)}</div>
        </div>
        <span className="spacer" />
        <button className="btn secondary" onClick={onClear}>Clear cart</button>
        <button className="btn" disabled={placing || calculating} onClick={onCheckout}>Place order</button>
      </div>
    </>
  );
}
