const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Readable bill; the print stylesheet hides everything else, so window.print() prints only the bill. */
export default function BillView({ bill, onClose }) {
  return (
    <section className="card bill">
      <h2>🧾 {bill.billId ? `Bill #${String(bill.billId).padStart(5, "0")}` : "Bill preview"}</h2>
      <p style={{ textAlign: "center" }} className="muted">{String(bill.createdAt).replace("T", " ").slice(0, 16)}</p>
      <p><strong>Customer:</strong> {bill.customerName}</p>
      <div className="table-wrap">
        <table style={{ minWidth: 380 }}>
          <thead><tr><th>Item</th><th className="num">Price</th><th className="num">Qty</th><th className="num">Item total</th></tr></thead>
          <tbody>
            {bill.items.map((i, idx) => (
              <tr key={idx}><td>{i.productName}</td><td className="num">{money(i.unitPrice)}</td><td className="num">{i.quantity}</td><td className="num">{money(i.itemTotal)}</td></tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td colSpan="3" className="num">Subtotal</td><td className="num">{money(bill.subtotal)}</td></tr>
            <tr><td colSpan="3" className="num">Discount ({bill.discountPercent}%)</td><td className="num">- {money(bill.discountAmount)}</td></tr>
            <tr><td colSpan="3" className="num"><strong>Final amount to pay</strong></td><td className="num"><strong>{money(bill.finalAmount)}</strong></td></tr>
          </tfoot>
        </table>
      </div>
      {bill.discountPercent === 0 && <p className="muted">A 10% discount applies when the subtotal is greater than ₹1,000.</p>}
      <p style={{ textAlign: "center" }} className="muted">Thank you for shopping with us!</p>
      <div className="btn-row no-print">
        <button className="btn" onClick={() => window.print()}>🖨 Print bill</button>
        {onClose && <button className="btn secondary" onClick={onClose}>Close</button>}
      </div>
    </section>
  );
}
