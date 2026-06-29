import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function SignupPage({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', college: '', targetRole: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/signup', form);
      onLogin(res.data.user, res.data.token);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl">
        <h1 className="text-3xl font-semibold">Create Your Account</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3" placeholder="College" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3" placeholder="Target Role" value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })} />
          <input className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button className="w-full rounded-lg bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Sign Up</button>
        </form>
        <p className="mt-4 text-sm text-slate-400">
          Already have an account? <Link className="text-cyan-400" to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
