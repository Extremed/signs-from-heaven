import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

interface RelatedTopic {
  title: string;
  path: string;
  description: string;
}

interface RelatedTopicsProps {
  topics: RelatedTopic[];
}

export default function RelatedTopics({ topics }: RelatedTopicsProps) {
  if (topics.length === 0) return null;

  return (
    <div className="glass-effect rounded-xl p-6 lg:p-8">
      <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6 flex items-center gap-2">
        <BookOpen size={24} />
        Related Topics
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <Link
            key={topic.path}
            to={topic.path}
            className="group p-4 rounded-lg bg-slate-900/40 border border-amber-300/20 hover:border-amber-300/50 hover:bg-slate-900/60 transition-all"
          >
            <h3 className="cinzel-font text-lg text-amber-300 group-hover:text-amber-200 transition-colors mb-1">
              {topic.title}
            </h3>
            <p className="cormorant-font text-sm text-slate-400">
              {topic.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
