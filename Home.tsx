import { Link } from 'react-router';
import { topics } from '@/data/topics';
import { Atom } from 'lucide-react';

export default function Home() {
  const categories = [...new Set(topics.map(t => t.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-50 animate-pulse"></div>
              <Atom className="relative w-10 h-10 text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Nuclear Science Explorer</h1>
              <p className="text-blue-300 text-sm mt-1">An educational journey through nuclear power and atomic science</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {categories.map(category => {
          const categoryTopics = topics.filter(t => t.category === category);
          
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full"></div>
                {category}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTopics.map(topic => (
                  <Link
                    key={topic.id}
                    to={`/topic/${topic.id}`}
                    className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-6 border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 backdrop-blur-sm"
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 rounded-xl transition-all duration-300"></div>
                    
                    <div className="relative">
                      <div className="text-4xl mb-4">{topic.icon}</div>
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {topic.description}
                      </p>
                      
                      <div className="mt-4 flex items-center text-blue-400 text-sm font-medium">
                        <span className="group-hover:translate-x-1 transition-transform">Learn more</span>
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-slate-400 text-sm">
            Educational resource for understanding nuclear science and technology
          </p>
        </div>
      </footer>
    </div>
  );
}
