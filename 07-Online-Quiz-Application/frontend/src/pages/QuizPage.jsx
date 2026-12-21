import { useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { fetchAttempts, fetchQuestions, submitQuiz } from "../api/quizApi";
import Notice from "../components/Notice.jsx";
import QuestionCard from "../components/QuestionCard.jsx";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadAttempts = () => fetchAttempts().then(setAttempts).catch(() => {});

  const loadQuiz = async () => {
    setLoading(true);
    setResult(null);
    setAnswers({});
    try { setQuestions(await fetchQuestions()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadQuiz(); loadAttempts(); }, []);

  const select = (qid, idx) => setAnswers((a) => ({ ...a, [qid]: idx }));
  const answered = Object.keys(answers).length;

  const submit = async () => {
    if (answered < questions.length) {
      setNotice({ type: "error", text: `Please answer all questions (${answered}/${questions.length} answered).` });
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitQuiz(name.trim(), questions.map((q) => ({ questionId: q.id, selectedIndex: answers[q.id] })));
      setResult(res);
      setNotice({ type: "success", text: `Quiz submitted. You scored ${res.score} out of ${res.total}.` });
      loadAttempts();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setSubmitting(false); }
  };

  const byId = (id) => result?.results.find((r) => r.questionId === id);

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      {result && (
        <section className="card">
          <h2>Result for {result.studentName}</h2>
          <div className="grid">
            <div className="stat"><div className="label">Score</div><div className="value">{result.score} / {result.total}</div></div>
            <div className="stat"><div className="label">Percentage</div><div className="value">{result.percentage}%</div></div>
          </div>
          <div className="btn-row" style={{ marginTop: 12 }}><button className="btn" onClick={loadQuiz}>Take the quiz again</button></div>
        </section>
      )}

      {loading ? <div className="loading">Loading questions…</div> : questions.length === 0 ? (
        <div className="empty">No questions available.</div>
      ) : (
        <>
          {!result && (
            <section className="card">
              <div className="grid-form">
                <div className="field">
                  <label htmlFor="sname">Your name (optional)</label>
                  <input id="sname" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="muted">Answered {answered} of {questions.length}</div>
              </div>
            </section>
          )}
          {questions.map((q, i) => (
            <QuestionCard key={q.id} number={i + 1} question={q} selected={answers[q.id] ?? byId(q.id)?.selectedIndex ?? null} onSelect={select} result={byId(q.id)} />
          ))}
          {!result && <button className="btn" disabled={submitting} onClick={submit}>{submitting ? "Submitting…" : "Submit Quiz"}</button>}
        </>
      )}

      <section className="card" style={{ marginTop: 24 }}>
        <h2>Recent attempts</h2>
        {attempts.length === 0 ? <div className="empty">No attempts yet.</div> : (
          <div className="table-wrap">
            <table style={{ minWidth: 380 }}>
              <thead><tr><th>Name</th><th>Score</th><th>Time</th></tr></thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id}><td>{a.studentName}</td><td>{a.score} / {a.totalQuestions}</td><td>{String(a.attemptedAt).replace("T", " ").slice(0, 16)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
