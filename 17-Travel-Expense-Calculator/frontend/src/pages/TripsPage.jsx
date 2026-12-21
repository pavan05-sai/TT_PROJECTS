import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { calculateTrip, deleteTrip, fetchTrips, saveTrip } from "../api/tripApi";
import Notice from "../components/Notice.jsx";
import TripForm from "../components/TripForm.jsx";

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    try { setTrips(await fetchTrips()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const calculate = async (req) => {
    setBusy(true);
    try { setResult(await calculateTrip(req)); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setBusy(false); }
  };

  const save = async (req) => {
    setBusy(true);
    try {
      const saved = await saveTrip(req);
      setResult(saved);
      setNotice({ type: "success", text: `Trip to ${saved.destination} saved` });
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setBusy(false); }
  };

  const remove = async (t) => {
    if (!window.confirm(`Delete the trip to ${t.destination}?`)) return;
    try { await deleteTrip(t.id); setNotice({ type: "success", text: "Trip deleted" }); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="two-col">
        <section className="card">
          <h2>Plan a trip</h2>
          <TripForm onCalculate={calculate} onSave={save} busy={busy} />
        </section>
        <section className="card">
          <h2>Cost summary</h2>
          {!result ? <div className="empty">Fill in the form and press <strong>Calculate</strong>.</div> : (
            <>
              <p><strong>{result.destination}</strong> · {result.days} day(s) · {result.travellers} traveller(s)</p>
              <div className="grid">
                <div className="stat"><div className="label">Travel</div><div className="value" style={{ fontSize: "1.1rem" }}>{money(result.travelCost)}</div></div>
                <div className="stat"><div className="label">Accommodation</div><div className="value" style={{ fontSize: "1.1rem" }}>{money(result.accommodationCost)}</div></div>
                <div className="stat"><div className="label">Food</div><div className="value" style={{ fontSize: "1.1rem" }}>{money(result.foodCost)}</div></div>
              </div>
              <div className="grid" style={{ marginTop: 12 }}>
                <div className="stat"><div className="label">Total trip cost</div><div className="value">{money(result.totalCost)}</div></div>
                <div className="stat"><div className="label">Cost per traveller</div><div className="value">{money(result.costPerTraveller)}</div></div>
                <div className="stat"><div className="label">Cost per day</div><div className="value">{money(result.costPerDay)}</div></div>
              </div>
            </>
          )}
        </section>
      </div>

      <section className="card">
        <h2>Saved trips</h2>
        {loading ? <div className="loading">Loading trips…</div> : trips.length === 0 ? (
          <div className="empty">No saved trips yet. Calculate a trip and click <strong>Save trip</strong>.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Destination</th><th className="num">Days</th><th className="num">Travellers</th><th className="num">Travel</th><th className="num">Stay</th><th className="num">Food</th><th className="num">Total</th><th className="num">Per traveller</th><th /></tr></thead>
              <tbody>
                {trips.map((t) => (
                  <tr key={t.id}>
                    <td><strong>{t.destination}</strong></td><td className="num">{t.days}</td><td className="num">{t.travellers}</td>
                    <td className="num">{money(t.travelCost)}</td><td className="num">{money(t.accommodationCost)}</td><td className="num">{money(t.foodCost)}</td>
                    <td className="num"><strong>{money(t.totalCost)}</strong></td><td className="num">{money(t.costPerTraveller)}</td>
                    <td><button className="btn small danger" onClick={() => remove(t)}>Delete</button></td>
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
