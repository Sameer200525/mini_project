import { Link } from 'react-router-dom';

const companyOptions = [
  { name: 'Google', role: 'SDE Intern', rounds: ['25 MCQs', '3 DSA', 'HR'] },
  { name: 'Microsoft', role: 'Software Engineer', rounds: ['25 MCQs', '3 DSA', 'HR'] },
  { name: 'Amazon', role: 'SDE Intern', rounds: ['25 MCQs', '3 DSA', 'HR'] },
  { name: 'Meta', role: 'Software Engineer', rounds: ['25 MCQs', '3 DSA', 'HR'] },
  { name: 'Apple', role: 'SDE Intern', rounds: ['25 MCQs', '3 DSA', 'HR'] }
];

function DashboardPage({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Welcome back</p>
            <h1 className="text-3xl font-semibold">{user.name}</h1>
            <p className="mt-2 text-slate-400">{user.college || 'College not provided'} • {user.targetRole || 'Target role pending'}</p>
          </div>
          <button onClick={onLogout} className="rounded-lg border border-slate-700 px-4 py-2 text-sm">Logout</button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Practice Companies</h2>
            <div className="mt-6 space-y-4">
              {companyOptions.map((company) => (
                <div key={company.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{company.name}</h3>
                      <p className="text-sm text-slate-400">{company.role}</p>
                    </div>
                    <Link to="/interview" state={{ company }} className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">Start Prep</Link>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {company.rounds.map((round) => (
                      <span key={round} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{round}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Why this platform</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>• Company-specific interview roadmaps</li>
              <li>• Mock MCQ, coding, and HR rounds</li>
              <li>• Browser-based proctoring with face and tab monitoring</li>
              <li>• Instant feedback and result summaries</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
