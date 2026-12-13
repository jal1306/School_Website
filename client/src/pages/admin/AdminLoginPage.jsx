import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, ArrowLeft, LogIn } from 'lucide-react';
import { adminApi, setAuthToken } from '../../api';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminApi.login({ email, password });
      setAuthToken(res.token);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@nalandahorizon.edu.in');
    setPassword('Admin@1234');
  };

  return (
    <div className="min-h-screen bg-[#091929] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-amber-300 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Public School Website
        </Link>

        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 space-y-6 border border-[#E7E0D3]">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#0F2942] text-amber-300 flex items-center justify-center mx-auto">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#0F2942]">
              School Staff Admin Panel
            </h1>
            <p className="text-xs text-slate-500">
              Sign in to manage website content, gallery albums, and parent enquiries.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Staff Email or Username
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nalandahorizon.edu.in"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm focus:bg-white focus:outline-none focus:border-[#0F2942]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm focus:bg-white focus:outline-none focus:border-[#0F2942]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E7E0D3] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0F2942] inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#C86D2D]" /> Default Staff Credentials
              </span>
              <button
                type="button"
                onClick={fillDemo}
                className="text-[#C86D2D] font-semibold hover:underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-slate-600">
              Email: <code className="font-mono text-[#0F2942]">admin@nalandahorizon.edu.in</code>
            </div>
            <div className="text-slate-600">
              Password: <code className="font-mono text-[#0F2942]">Admin@1234</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
