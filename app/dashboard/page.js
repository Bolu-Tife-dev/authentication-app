'use client';
// app/dashboard/page.js
// Protected dashboard page - only accessible when logged in

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/user/profile');
      if (!res.ok) {
        // Not authenticated - redirect to login
        router.push('/login');
        return;
      }
      const data = await res.json();
      setUser(data.user);
    } catch {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="w-10 h-10 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const joinedDate = new Date(user.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Welcome Header */}
      <div className="mb-10 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-green-600 dark:text-green-400 font-medium">You're logged in</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Welcome back, <span className="text-blue-500">{user.username}</span> 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Here's your personal dashboard overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {[
          {
            label: 'Account Status',
            value: 'Active',
            sub: 'Your account is in good standing',
            icon: '✅',
            color: 'text-green-500',
          },
          {
            label: 'Member Since',
            value: joinedDate,
            sub: 'Thank you for joining us!',
            icon: '📅',
            color: 'text-blue-500',
          },
          {
            label: 'Security',
            value: 'Protected',
            sub: 'Password is securely hashed',
            icon: '🔒',
            color: 'text-purple-500',
          },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 animate-slide-up hover:border-blue-500/30 transition-all duration-300"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="text-3xl mb-3">{stat.icon}</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
            <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Account Info Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6 animate-slide-up">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Account Details
        </h2>
        <div className="space-y-4">
          {[
            { label: 'Username', value: user.username },
            { label: 'Email', value: user.email },
            { label: 'User ID', value: user.id, mono: true },
          ].map((item) => (
            <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-2 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 sm:w-32">{item.label}</span>
              <span className={`text-sm text-gray-900 dark:text-white ${item.mono ? 'font-mono text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded' : 'font-medium'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-slide-up">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/profile"
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            View Profile
          </Link>
        </div>
      </div>

      {/* How it Works — helpful for portfolio viewers */}
      <div className="mt-10 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10 animate-fade-in">
        <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3 uppercase tracking-wider">
          🧑‍💻 About This Project
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          This is a full-stack authentication demo built for a portfolio. It uses{' '}
          <strong className="text-gray-800 dark:text-gray-200">Next.js 14 App Router</strong>,{' '}
          <strong>Supabase (PostgreSQL)</strong> for data storage,{' '}
          <strong className="text-gray-800 dark:text-gray-200">bcrypt</strong> for password hashing, and{' '}
          <strong className="text-gray-800 dark:text-gray-200">JWT tokens</strong> stored in HTTP-only cookies for secure authentication.
        </p>
      </div>
    </div>
  );
}
