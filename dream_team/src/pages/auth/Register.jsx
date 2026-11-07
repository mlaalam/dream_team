import React, { useState } from 'react';
import { useRegisterMutation } from '../../redux/services/auth';
import { useNavigate } from 'react-router-dom';

export default function Register() {

  const [data, setData] = useState({
    name: '',
    email: '',
    role: 'client',
    password: '',
    password_confirmation: '',
  });
  
  const [errors, setErrors] = useState({});
  const [register, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const response = await register(data).unwrap();
      console.log("Response received:", response);
      if (response?.accessToken) {
        localStorage.setItem('token', response.accessToken);
      }
      navigate('/');
    } catch (err) {
      const apiErrors = err?.data?.errors;
      if (err?.status === 422 && apiErrors) {
        const newErrors = {}; 
        for (const key in apiErrors) newErrors[key] = apiErrors[key][0];
        setErrors(newErrors);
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
          <h2 className="text-3xl font-extrabold tracking-tight">Create Account</h2>
          <p className="text-sm text-gray-400 mt-2">
            Join Maarrach and launch your digital agency projects
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Name"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
            />
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Confirm Password</label>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={data.password_confirmation}
              onChange={(e) => setData({ ...data, password_confirmation: e.target.value })}
              className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69] transition-colors"
            />
            {errors.password_confirmation && <p className="text-red-400 text-xs mt-1">{errors.password_confirmation}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 bg-[#D5EF69] text-[#0A0C10] font-bold text-sm rounded-xl hover:bg-white transition-all cursor-pointer mt-2 disabled:opacity-50"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center mt-6 text-sm text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="text-[#D5EF69] font-semibold hover:underline">
            Sign in
          </a>
        </div>

      </div>
    </div>
  );
}