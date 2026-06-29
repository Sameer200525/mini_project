import { Link, useLocation } from 'react-router-dom';

function ResultsPage() {
  const location = useLocation();
  const { company, answers, violations, timeLeft, interview } = location.state || {};

  const answeredCount = Object.keys(answers).length;
  const mcqCorrect = Object.values(answers).filter((answer) => answer === 'O(log n)' || answer === 'HashMap + Doubly Linked List' || answer === 'Merge Sort').length;
  const hrSubmitted = Object.values(answers).some((answer) => typeof answer === 'string' && answer.trim().length > 20);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Results</p>
          <h1 className="mt-2 text-3xl font-semibold">{company?.name || 'Practice Session'} Summary</h1>
          <p className="mt-3 text-slate-400">{company?.role || 'Role'} • {interview?.summary || 'Company-specific mock interview complete.'}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Score Breakdown</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex justify-between"><span>Questions Answered</span><span>{answeredCount}</span></div>
              <div className="flex justify-between"><span>MCQ Progress</span><span>{mcqCorrect}/25</span></div>
              <div className="flex justify-between"><span>DSA Round</span><span>{interview?.dsaQuestions?.length || 0} questions</span></div>
              <div className="flex justify-between"><span>HR Round</span><span>{hrSubmitted ? 'Submitted' : 'Pending'}</span></div>
              <div className="flex justify-between"><span>Proctoring Violations</span><span>{violations || 0}</span></div>
              <div className="flex justify-between"><span>Time Remaining</span><span>{timeLeft || 0}s</span></div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Feedback</h2>
            <p className="mt-4 text-sm text-slate-400">
              Your answer structure is strong. For the next session, focus on giving more specific examples and concise reasoning in HR responses.
            </p>
            <Link to="/dashboard" className="mt-6 inline-block rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950">Return to Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
