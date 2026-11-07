import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation } from '../../redux/services/auth';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const result = await login({ email, password }).unwrap();
      localStorage.setItem('token', result.accessToken);
      navigate('/');
    } catch (err) {
      if (err?.status === 422 && err?.data?.errors) {
        setErrors({
          email: err.data.errors.email?.[0] || '',
          password: err.data.errors.password?.[0] || '',
        });
      } else if (err?.data?.message) {
        setErrors({ email: err.data.message });
      } else {
        setErrors({ email: 'An unexpected error occurred.' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/5 border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight">Welcome Back</h2>
          <p className="text-sm text-gray-400 mt-2">
            Sign in to access your Maarrach dashboard & orders
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="w-full">
            <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
            <div className="relative w-full">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl pl-4 pr-11 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors cursor-pointer z-10 p-1 flex items-center justify-center"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 bg-[#D5EF69] text-[#0A0C10] font-bold text-sm rounded-xl hover:bg-white transition-all cursor-pointer mt-2 disabled:opacity-50"
          >
            {isLoading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center mt-6 text-sm text-gray-400">
          Don't have an account?{' '}
          <a href="/register" className="text-[#D5EF69] font-semibold hover:underline">
            Register here
          </a>
        </div>

      </div>
    </div>
  );
}