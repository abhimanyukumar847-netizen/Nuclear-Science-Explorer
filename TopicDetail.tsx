import { useParams, Link } from 'react-router';
import { topics } from '@/data/topics';
import { ArrowLeft } from 'lucide-react';

export default function TopicDetail() {
  const { id } = useParams();
  const topic = topics.find(t => t.id === id);

  if (!topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Topic Not Found</h1>
          <Link to="/" className="text-blue-400 hover:text-blue-300">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const contentSections = topic.content.split('\n\n');

  const renderContent = (section: string, index: number) => {
    const isHeading = section.startsWith('**') && section.endsWith('**');
    const isSubheading = section.startsWith('**') && section.includes(':**');
    
    if (isSubheading) {
      const parts = section.split(':**');
      const heading = parts[0].replace(/\*\*/g, '');
      const content = parts[1]?.trim() || '';
      
      return (
        <div key={index} className="mb-6">
          <h3 className="text-xl font-semibold text-blue-300 mb-2">{heading}:</h3>
          {content && <p className="text-slate-200 leading-relaxed whitespace-pre-line">{content}</p>}
        </div>
      );
    }
    
    if (isHeading) {
      return (
        <h2 key={index} className="text-2xl font-bold text-white mb-4 mt-8 first:mt-0">
          {section.replace(/\*\*/g, '')}
        </h2>
      );
    }
    
    return (
      <p key={index} className="text-slate-200 leading-relaxed mb-4 whitespace-pre-line">
        {section.split('**').map((part, i) => 
          i % 2 === 0 ? part : <strong key={i} className="text-white font-semibold">{part}</strong>
        )}
      </p>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Topics</span>
          </Link>
          
          <div className="flex items-start gap-4">
            <div className="text-5xl">{topic.icon}</div>
            <div className="flex-1">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-medium mb-3">
                {topic.category}
              </div>
              <h1 className="text-4xl font-bold text-white mb-3">{topic.title}</h1>
              <p className="text-xl text-blue-200">{topic.description}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
          {contentSections.map(renderContent)}
        </article>

        {/* Related Topics */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Related Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topics
              .filter(t => t.category === topic.category && t.id !== topic.id)
              .slice(0, 4)
              .map(relatedTopic => (
                <Link
                  key={relatedTopic.id}
                  to={`/topic/${relatedTopic.id}`}
                  className="group bg-gradient-to-br from-slate-800/40 to-slate-900/40 rounded-lg p-4 border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{relatedTopic.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors mb-1">
                        {relatedTopic.title}
                      </h3>
                      <p className="text-slate-400 text-sm">{relatedTopic.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-slate-400 text-sm">
            Educational resource for understanding nuclear science and technology
          </p>
        </div>
      </footer>
    </div>
  );
}
