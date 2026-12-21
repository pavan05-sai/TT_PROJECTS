const LETTERS = ["A", "B", "C", "D"];

/** Before submit: radio options only. After submit (result given): shows correct / wrong marks. */
export default function QuestionCard({ number, question, selected, onSelect, result }) {
  return (
    <div className="card">
      <h3>{number}. {question.text}</h3>
      {question.options.map((opt, i) => {
        let cls = "option";
        if (result) {
          if (i === result.correctIndex) cls += " correct";
          else if (i === result.selectedIndex) cls += " wrong";
        }
        return (
          <label key={i} className={cls}>
            <input type="radio" name={`q-${question.id}`} checked={selected === i} disabled={!!result} onChange={() => onSelect(question.id, i)} />
            <span><strong>{LETTERS[i]}.</strong> {opt}</span>
            {result && i === result.correctIndex && <span className="badge green" style={{ marginLeft: "auto" }}>Correct answer</span>}
            {result && i === result.selectedIndex && i !== result.correctIndex && <span className="badge red" style={{ marginLeft: "auto" }}>Your answer</span>}
          </label>
        );
      })}
      {result && result.selectedIndex == null && <div className="field-error">You did not answer this question.</div>}
    </div>
  );
}
