// app/page.js
// Home page - landing page with hero section

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse-slow" />
            Full-Stack Authentication Demo
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 text-gray-900 dark:text-white">
            Secure Auth
            <span className="block text-blue-500 mt-1">Made Simple</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
            A production-grade authentication system built with Next.js, MongoDB, and JWT.
            Register, login, and manage your profile securely.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              Get Started — It's Free
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-2xl">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Strip */}
      <section className="border-t border-gray-200 dark:border-gray-800 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-8">
          <p className="text-sm text-gray-400 font-medium">Built with:</p>
          {techStack.map((tech) => (
            <span key={tech} className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-default">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: '🔐',
    title: 'JWT Authentication',
    description: 'Stateless authentication with JSON Web Tokens stored in secure HTTP-only cookies.',
  },
  {
    icon: '🗄️',
    title: 'Supabase Storage',
    description: 'Persist user data and profile images securely using Supabase Storage with fine-grained access control.',
  },
  {
    icon: '🛡️',
    title: 'Protected Routes',
    description: 'Dashboard and profile pages are protected — unauthorized users are redirected to login.',
  },
];

const techStack = ['Next.js 14', 'App Router', 'MongoDB', 'Mongoose', 'bcrypt', 'JWT', 'Tailwind CSS'];
