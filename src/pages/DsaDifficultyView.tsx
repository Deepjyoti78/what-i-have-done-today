import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTopicBySlug } from '../data/dsaCurriculum';
import { useApp } from '../store/useStore';

type FilterType = 'all' | 'not_started' | 'in_progress' | 'completed';

export default function DsaDifficultyView() {
  const { topicId, difficulty } = useParams();
  const navigate = useNavigate();
  const topic = getTopicBySlug(topicId || '');
  const { state } = useApp();
  
  const [filter, setFilter] = useState<FilterType>('all');

  if (!topic || !difficulty) {
    return <div className="p-8">Not found</div>;
  }

  const allProblems = topic.problems.filter((p) => p.difficulty === difficulty);
  
  // Calculate stats
  const completedCount = allProblems.filter(p => state.dsaProgress[p.id]?.status === 'completed').length;
  const inProgressCount = allProblems.filter(p => state.dsaProgress[p.id]?.status === 'in_progress').length;
  const notStartedCount = allProblems.length - completedCount - inProgressCount;
  const total = allProblems.length;
  const percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  // Filter problems
  const problems = allProblems.filter(p => {
    const status = state.dsaProgress[p.id]?.status || 'not_started';
    if (filter === 'all') return true;
    return status === filter;
  });

  const diffConfig = {
    easy: {
      color: '#486E45',
      bg: '#EBEFE9',
      title: 'Easy Problems',
      desc: 'Start with the basics. Build strong foundations.',
    },
    medium: {
      color: '#B57C23',
      bg: '#F8F1E4',
      title: 'Medium Problems',
      desc: 'Test your understanding. Recognize patterns.',
    },
    hard: {
      color: '#8D3232',
      bg: '#F3E9E9',
      title: 'Hard Problems',
      desc: 'Push your limits. Master complex concepts.',
    }
  };

  const currentConfig = diffConfig[difficulty as keyof typeof diffConfig];

  return (
    <div className="animate-fade-in pb-12 relative pt-2 max-w-5xl mx-auto">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-6">
        <div>
          <div className="text-[11px] font-bold tracking-widest uppercase mb-3 flex items-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
            <span>DSA</span> <span className="opacity-50">/</span> <span>{topic.name}</span> <span className="opacity-50">/</span> <span style={{ color: '#315D7A' }}>{difficulty}</span>
          </div>
          
          <h1 className="font-editorial text-5xl mb-2" style={{ color: '#315D7A' }}>
            {currentConfig.title}
          </h1>
          <p className="text-[#7D7676] text-[15px]">
            {currentConfig.desc}
          </p>
        </div>

        {/* Add New Question Card */}
        <button 
          className="w-full lg:w-80 rounded-[12px] p-4 flex items-center gap-4 transition-transform hover:-translate-y-1 text-left"
          style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid rgba(0,0,0,0.06)' }}
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E8F1F6', color: '#466C8B' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </div>
          <div className="flex-1">
            <h4 className="text-[11px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--color-burgundy)' }}>Add New Question</h4>
            <p className="text-[13px] text-[#7D7676] leading-tight">Add a custom problem to this list</p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#A29A9A]"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>

      {/* Progress Overview Card */}
      <div className="mb-8 rounded-[16px] flex flex-col md:flex-row overflow-hidden" style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
        <div className="p-5 flex items-center gap-5 md:w-1/3 md:border-r border-dashed border-[var(--color-border)]">
           <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F8EBEB', color: 'var(--color-burgundy)' }}>
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
               <line x1="18" y1="20" x2="18" y2="10"></line>
               <line x1="12" y1="20" x2="12" y2="4"></line>
               <line x1="6" y1="20" x2="6" y2="14"></line>
             </svg>
           </div>
           <div>
              <div className="text-[10px] font-bold tracking-widest uppercase mb-0.5" style={{ color: 'var(--color-text-muted)' }}>Progress Overview</div>
              <div className="text-2xl" style={{ color: 'var(--color-text-dark)' }}>
                 {completedCount} <span className="text-[15px] font-medium" style={{ color: 'var(--color-text-muted)' }}>/ {total}</span>
              </div>
              <div className="text-[13px] font-medium mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Completed</div>
           </div>
        </div>
        <div className="p-5 md:w-2/3 flex flex-col justify-center">
             <div className="flex items-center gap-4 mb-3">
             <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#F0EBE6' }}>
               <div className="h-full rounded-full transition-all duration-700" style={{ width: `${percentage}%`, backgroundColor: 'var(--color-burgundy)' }}></div>
             </div>
             <div className="text-2xl font-medium" style={{ color: 'var(--color-burgundy)' }}>{percentage}%</div>
           </div>
           <div className="flex items-center gap-5 text-[11px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#528C5E]"></div>
                {completedCount} Completed
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308]"></div>
                {inProgressCount} In Progress
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#C4BCBC' }}></div>
                {notStartedCount} Not Started
              </div>
           </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold border transition-all ${filter === 'all' ? 'border-[#315D7A] text-[#315D7A] bg-[#F4F8FA]' : 'border-[var(--color-border)] text-[#7D7676] hover:bg-[rgba(0,0,0,0.02)]'}`}
          >
            All ({total})
          </button>
          <button 
            onClick={() => setFilter('not_started')}
            className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold border transition-all ${filter === 'not_started' ? 'border-[#315D7A] text-[#315D7A] bg-[#F4F8FA]' : 'border-[var(--color-border)] text-[#7D7676] hover:bg-[rgba(0,0,0,0.02)]'}`}
          >
            Not Started ({notStartedCount})
          </button>
          <button 
            onClick={() => setFilter('in_progress')}
            className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold border transition-all ${filter === 'in_progress' ? 'border-[#315D7A] text-[#315D7A] bg-[#F4F8FA]' : 'border-[var(--color-border)] text-[#7D7676] hover:bg-[rgba(0,0,0,0.02)]'}`}
          >
            In Progress ({inProgressCount})
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-[8px] text-[13px] font-semibold border transition-all ${filter === 'completed' ? 'border-[#315D7A] text-[#315D7A] bg-[#F4F8FA]' : 'border-[var(--color-border)] text-[#7D7676] hover:bg-[rgba(0,0,0,0.02)]'}`}
          >
            Completed ({completedCount})
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[13px] text-[#7D7676] font-medium">
            <span>Sort by:</span>
            <select className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[8px] px-3 py-1.5 outline-none cursor-pointer text-[#494444]">
              <option>Default</option>
              <option>Difficulty</option>
              <option>Status</option>
            </select>
          </div>
          <div className="flex items-center gap-1 border border-[var(--color-border)] rounded-[8px] p-1">
            <button className="w-7 h-7 rounded flex items-center justify-center bg-[#315D7A] text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </button>
            <button className="w-7 h-7 rounded flex items-center justify-center text-[#958D8D] hover:bg-[rgba(0,0,0,0.04)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="rounded-[12px] border overflow-hidden mb-6" style={{ backgroundColor: 'var(--color-surface-elevated)', borderColor: 'var(--color-border)' }}>
        {problems.length === 0 ? (
          <div className="p-12 text-center text-[var(--color-text-muted)]">
            No problems match the selected filter.
          </div>
        ) : (
          problems.map((prob, index) => {
            const progress = state.dsaProgress[prob.id];
            const status = progress?.status || 'not_started';
            
            return (
              <div 
                key={prob.id}
                onClick={() => navigate(`/dsa/${topic.slug}/${difficulty}/${prob.slug}`)}
                className={`px-6 py-4 flex flex-col md:flex-row gap-4 md:items-center cursor-pointer transition-colors hover:bg-[rgba(0,0,0,0.01)] ${index !== problems.length - 1 ? 'border-b border-[var(--color-border)]' : ''}`}
              >
                {/* Left Side: Icon & Info */}
                <div className="flex-1 flex gap-4">
                  <div className="mt-1">
                    {status === 'completed' ? (
                      <div className="w-5 h-5 rounded-full border-2 border-[#486E45] bg-[#486E45] flex items-center justify-center text-white">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                    ) : status === 'in_progress' ? (
                      <div className="w-5 h-5 rounded-full border-2 border-[#EAB308] flex items-center justify-center text-[#EAB308]">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"></circle></svg>
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-[#C6BEBE] transition-colors hover:border-[#8E8686]"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-[17px] mb-1.5" style={{ color: 'var(--color-text-dark)' }}>{prob.title}</h3>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold bg-[#EBEFE9]" style={{ color: '#494444' }}>
                        {topic.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-[4px] text-[11px] font-bold" style={{ backgroundColor: '#E8F1F6', color: '#466C8B' }}>
                        {difficulty.toUpperCase()}
                      </span>
                    </div>
                    {prob.question && (
                      <p className="text-[13px] leading-relaxed max-w-2xl line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
                        {prob.question}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Side: Stats & Action */}
                <div className="flex flex-col md:flex-row items-center md:w-auto">
                   <div className="flex items-center border-l border-r border-dashed border-[var(--color-border)] px-5 py-3 mr-5 h-[70px]">
                     <div className="text-center flex flex-col items-center justify-center min-w-[70px]">
                       <div className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-[#958D8D] mb-1">
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                         Est. Time
                       </div>
                       <div className="text-[13px] font-bold" style={{ color: 'var(--color-text-dark)' }}>15–20 min</div>
                     </div>
                     <div className="h-full w-[1px] border-l border-dashed border-[var(--color-border)] mx-5"></div>
                     <div className="text-center flex flex-col items-center justify-center min-w-[70px]">
                       <div className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-[#958D8D] mb-1">
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                         Attempts
                       </div>
                       <div className="text-[13px] font-bold" style={{ color: 'var(--color-text-dark)' }}>{progress?.attempts || 0}</div>
                     </div>
                   </div>
                   
                   <div className="flex items-center gap-4">
                     {status === 'completed' ? (
                       <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#E6F3E6] text-[#2C622C]">
                         Completed
                       </span>
                     ) : status === 'in_progress' ? (
                       <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#FEF4E6] text-[#B87000]">
                         In Progress
                       </span>
                     ) : (
                       <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#EAE5E5] text-[#7D7676]">
                         Not Started
                       </span>
                     )}
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#A29A9A]"><polyline points="9 18 15 12 9 6"></polyline></svg>
                   </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Banner */}
      <div className="p-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 rounded-[12px]" style={{ backgroundColor: '#F1F7F9' }}>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm flex-shrink-0 text-[#315D7A]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="9" y1="18" x2="15" y2="18"></line><line x1="10" y1="22" x2="14" y2="22"></line><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path>
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-[15px] text-[#1C1A1A] leading-snug">Every expert was once a beginner.</h4>
            <p className="text-[#655D5D] text-xs mt-0.5">Solve consistently, learn deeply, and grow every day.</p>
          </div>
        </div>
        <button 
          onClick={() => navigate(allProblems.length > 0 ? `/dsa/${topic.slug}/${difficulty}/${allProblems[0].slug}` : `/dsa/${topic.slug}`)}
          className="w-full md:w-auto px-5 py-2.5 rounded-[8px] font-bold text-[13px] flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 text-white"
          style={{ backgroundColor: 'var(--color-burgundy)' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
          Continue Your Session
        </button>
      </div>

    </div>
  );
}
