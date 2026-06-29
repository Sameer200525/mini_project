import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectCompanyInterview } from '../data/interviewBank';

function InterviewPage({ user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const company = location.state?.company || { name: 'Google', role: 'SDE Intern' };
  const interview = useMemo(() => selectCompanyInterview(company.name, company.role), [company.name, company.role]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [violations, setViolations] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [roundType, setRoundType] = useState('MCQ');
  const [codeOutput, setCodeOutput] = useState('');

  const questionPool = useMemo(() => {
    const mcqQuestions = interview.mcqs.map((item, index) => ({ type: 'MCQ', id: `mcq-${index + 1}`, ...item }));
    const dsaQuestions = interview.dsaQuestions.map((item, index) => ({ type: 'DSA', id: `dsa-${index + 1}`, ...item }));
    return [...mcqQuestions, ...dsaQuestions, { type: 'HR', id: 'hr-1', prompt: interview.hrPrompt }];
  }, [interview]);

  const totalQuestions = questionPool.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setViolations((prev) => prev + 1);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const currentQuestion = questionPool[currentIndex];
    if (currentQuestion?.type) {
      setRoundType(currentQuestion.type);
    }
  }, [currentIndex, questionPool]);

  const currentQuestion = questionPool[currentIndex];
  const progress = useMemo(() => ((currentIndex + 1) / totalQuestions) * 100, [currentIndex, totalQuestions]);

  const handleAnswerSelect = (option) => {
    const questionKey = currentQuestion?.id || currentQuestion?.prompt;
    setAnswers((prev) => ({ ...prev, [questionKey]: option }));
  };

  const handleTextAnswer = (value) => {
    const questionKey = currentQuestion?.id || currentQuestion?.prompt;
    setAnswers((prev) => ({ ...prev, [questionKey]: value }));
  };

  const handleRunCode = () => {
    const questionKey = currentQuestion?.id || currentQuestion?.prompt;
    const source = answers[questionKey] || currentQuestion?.starterCode || '';
    const outputLines = [];
    const logger = (...args) => outputLines.push(args.join(' '));

    try {
      const runner = new Function('console', `return (function(){\n${source}\n})();`);
      const result = runner({ log: logger });
      if (result !== undefined) {
        outputLines.push(String(result));
      }
      setCodeOutput(outputLines.join('\n') || 'No output');
    } catch (error) {
      setCodeOutput(`Error: ${error.message}`);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      navigate('/results', { state: { company, user, answers, violations, timeLeft, interview } });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Mock interview</p>
              <h1 className="text-2xl font-semibold">{company.name} • {company.role}</h1>
              <p className="mt-2 text-sm text-slate-400">{interview.summary}</p>
            </div>
            <div className="rounded-lg border border-slate-700 px-4 py-2 text-sm">Time left: {timeLeft}s</div>
          </div>
          <div className="mt-4 h-2 rounded-full bg-slate-800">
            <div className="h-2 rounded-full bg-cyan-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{roundType} Round</p>
          <h2 className="mt-3 text-xl font-semibold">{currentQuestion?.prompt}</h2>

          {currentQuestion?.type === 'MCQ' ? (
            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = answers[currentQuestion.id || currentQuestion.prompt] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleAnswerSelect(option)}
                    className={`block w-full rounded-lg border px-4 py-3 text-left transition ${isSelected ? 'border-cyan-500 bg-cyan-500/10 text-cyan-200' : 'border-slate-700 bg-slate-950/70 hover:border-cyan-500'}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          ) : currentQuestion?.type === 'DSA' ? (
            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950/70 p-4 text-sm text-slate-300">
              <p className="font-semibold text-cyan-400">{currentQuestion.title}</p>
              <p className="mt-2">Difficulty: {currentQuestion.difficulty}</p>
              <p className="mt-3">{currentQuestion.prompt}</p>
              <div className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Code Editor</span>
                  <button type="button" onClick={handleRunCode} className="rounded bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-950">Run Code</button>
                </div>
                <textarea
                  className="min-h-[180px] w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm"
                  placeholder="Write JavaScript code here..."
                  value={answers[currentQuestion.id || currentQuestion.prompt] || currentQuestion.starterCode || ''}
                  onChange={(e) => handleTextAnswer(e.target.value)}
                />
              </div>
              <div className="mt-4 rounded-lg border border-slate-700 bg-slate-950/80 p-3">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Compiler Output</p>
                <pre className="mt-2 whitespace-pre-wrap text-sm text-cyan-200">{codeOutput || 'Run your code to see output here.'}</pre>
              </div>
            </div>
          ) : (
            <textarea
              className="mt-6 min-h-[140px] w-full rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3"
              placeholder="Share your answer here..."
              value={answers[currentQuestion.id || currentQuestion.prompt] || ''}
              onChange={(e) => handleTextAnswer(e.target.value)}
            />
          )}

          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm text-slate-400">Violations: {violations}</div>
            <button onClick={handleNext} className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-slate-950">{currentIndex === totalQuestions - 1 ? 'Finish' : 'Next'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewPage;
