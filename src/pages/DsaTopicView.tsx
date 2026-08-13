import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTopicBySlug } from '../data/dsaCurriculum';
import { useApp } from '../store/useStore';

export default function DsaTopicView() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const topic = getTopicBySlug(topicId || '');
  const { state } = useApp();

  if (!topic) {
    return <div className="p-8">Topic not found</div>;
  }

  const getStats = (difficulty: 'easy' | 'medium' | 'hard') => {
    const problems = topic.problems.filter((p) => p.difficulty === difficulty);
    const completed = problems.filter(
      (p) => state.dsaProgress[p.id]?.status === 'completed'
    ).length;
    const inProgress = problems.filter(
      (p) => state.dsaProgress[p.id]?.status === 'in_progress'
    ).length;
    const total = problems.length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, inProgress, total, percentage };
  };

  const easy = getStats('easy');
  const medium = getStats('medium');
  const hard = getStats('hard');

  const totalCompleted = easy.completed + medium.completed + hard.completed;
  const totalInProgress = easy.inProgress + medium.inProgress + hard.inProgress;
  const totalProblems = easy.total + medium.total + hard.total;
  const totalNotStarted = totalProblems - totalCompleted - totalInProgress;
  const totalPercentage = totalProblems === 0 ? 0 : Math.round((totalCompleted / totalProblems) * 100);

  return (
    <div className="animate-fade-in pb-12 relative pt-2 max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="flex-1">
            <div className="text-[11px] font-bold tracking-widest mb-1.5 uppercase" style={{ color: 'var(--color-text-muted)' }}>
              DSA / {topic.name}
            </div>
            <h1 className="font-editorial text-4xl md:text-5xl mb-2" style={{ color: 'var(--color-text-dark)' }}>
              {topic.name}
            </h1>
            {topic.description && (
              <p className="text-sm max-w-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {topic.description}
              </p>
            )}
          </div>
          
          {/* Top Right Graphic placeholder */}
          <div className="w-full md:w-56 h-28 rounded-2xl relative overflow-hidden flex-shrink-0" style={{ backgroundColor: 'rgba(122,30,30,0.03)', border: '1px solid rgba(122,30,30,0.08)' }}>
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center shadow-sm" style={{ color: 'var(--color-burgundy)' }}>
              <span className="font-mono font-bold text-sm">[ ]</span>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40">
               <div className="flex mt-2">
                 {[0,1,2,3,4].map(i => (
                   <div key={i} className="w-8 h-8 border border-[var(--color-text-dark)] flex items-center justify-center bg-transparent -ml-[1px]" style={{ transform: 'skewX(-15deg)', transformOrigin: 'bottom left' }}></div>
                 ))}
               </div>
               <div className="flex gap-[25px] mt-1 ml-4">
                 {[0,1,2,3,4].map(i => (
                   <span key={i} className="text-[9px] font-mono font-bold" style={{ color: 'var(--color-text-muted)' }}>{i}</span>
                 ))}
               </div>
            </div>
          </div>
        </div>

        {/* Overall Progress Card */}
        <div className="mt-6 rounded-[20px] flex flex-col md:flex-row overflow-hidden" style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}>
          <div className="p-4 md:p-5 flex items-center gap-4 md:w-[35%] md:border-r border-[var(--color-border)]">
             <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(138,119,112,0.15)' }}>
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                 <line x1="12" y1="20" x2="12" y2="10"></line>
                 <line x1="18" y1="20" x2="18" y2="4"></line>
                 <line x1="6" y1="20" x2="6" y2="16"></line>
               </svg>
             </div>
             <div>
                <div className="text-[9px] font-bold tracking-widest uppercase mb-0.5" style={{ color: 'var(--color-text-muted)' }}>Overall Progress</div>
                <div className="text-2xl" style={{ color: 'var(--color-text-dark)' }}>
                   {totalCompleted} <span className="text-sm font-normal" style={{ color: 'var(--color-text-muted)' }}>/ {totalProblems} Problems</span>
                </div>
             </div>
          </div>
          <div className="p-4 md:p-5 md:w-[65%] flex flex-col justify-center">
             <div className="flex items-center gap-3 mb-2.5">
               <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(138,119,112,0.15)' }}>
                 <div className="h-full rounded-full transition-all duration-700" style={{ width: `${totalPercentage}%`, backgroundColor: 'var(--color-burgundy)' }}></div>
               </div>
               <div className="text-2xl font-medium" style={{ color: 'var(--color-burgundy)' }}>{totalPercentage}%</div>
             </div>
             <div className="flex items-center gap-4 text-[10px] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#71A579]"></div>
                  {totalCompleted} Completed
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#EAB308]"></div>
                  {totalInProgress} In Progress
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(138,119,112,0.3)' }}></div>
                  {totalNotStarted} Not Started
                </div>
             </div>
          </div>
        </div>

        {/* Problems by Difficulty */}
        <h2 className="font-editorial text-2xl mt-8 mb-4" style={{ color: 'var(--color-text-dark)' }}>Problems by Difficulty</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Easy Card */}
          <div className="rounded-[16px] flex flex-col group transition-all hover:-translate-y-1" style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
            <div className="p-5 flex-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#EBEFE9', color: '#486E45' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c0-5-3-9-7-10 4-1 8 0 10 5" />
                    <path d="M12 22c0-5 3-9 7-10-4-1-8 0-10 5" />
                    <line x1="12" y1="22" x2="12" y2="12" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold tracking-widest text-[#486E45] text-[13px] uppercase mb-0.5">Easy</h3>
                  <div className="text-[11px] text-[rgba(72,110,69,0.7)] font-medium">{easy.total} Problems</div>
                </div>
              </div>
              
              <hr className="border-[rgba(0,0,0,0.05)] mb-5" />
              
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-3xl text-[#2C3E2A]">
                    {easy.completed} <span className="font-sans text-sm text-[rgba(44,62,42,0.6)] font-medium">/ {easy.total}</span>
                  </div>
                  <div className="text-xs text-[rgba(44,62,42,0.6)] mt-1 font-medium">Completed</div>
                </div>
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
                    <path stroke="rgba(72,110,69,0.15)" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" />
                    <path stroke="#486E45" strokeDasharray={`${easy.percentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <div className="absolute font-bold text-[10px] text-[#2C3E2A]">{easy.percentage}%</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-[rgba(0,0,0,0.05)]">
              <Link to={`/dsa/${topic.slug}/easy`} className="w-full py-3.5 text-[#486E45] font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors hover:bg-[rgba(72,110,69,0.04)] rounded-b-[16px]">
                View Easy Problems
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </div>

          {/* Medium Card */}
          <div className="rounded-[16px] flex flex-col group transition-all hover:-translate-y-1" style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
            <div className="p-5 flex-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F8F1E4', color: '#B57C23' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold tracking-widest text-[#B57C23] text-[13px] uppercase mb-0.5">Medium</h3>
                  <div className="text-[11px] text-[rgba(181,124,35,0.7)] font-medium">{medium.total} Problems</div>
                </div>
              </div>
              
              <hr className="border-[rgba(0,0,0,0.05)] mb-5" />
              
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-3xl text-[#4A3411]">
                    {medium.completed} <span className="font-sans text-sm text-[rgba(74,52,17,0.6)] font-medium">/ {medium.total}</span>
                  </div>
                  <div className="text-xs text-[rgba(74,52,17,0.6)] mt-1 font-medium">Completed</div>
                </div>
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
                    <path stroke="rgba(181,124,35,0.15)" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" />
                    <path stroke="#B57C23" strokeDasharray={`${medium.percentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <div className="absolute font-bold text-[10px] text-[#4A3411]">{medium.percentage}%</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-[rgba(0,0,0,0.05)]">
              <Link to={`/dsa/${topic.slug}/medium`} className="w-full py-3.5 text-[#B57C23] font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors hover:bg-[rgba(181,124,35,0.04)] rounded-b-[16px]">
                View Medium Problems
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </div>

          {/* Hard Card */}
          <div className="rounded-[16px] flex flex-col group transition-all hover:-translate-y-1" style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
            <div className="p-5 flex-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F3E9E9', color: '#8D3232' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold tracking-widest text-[#8D3232] text-[13px] uppercase mb-0.5">Hard</h3>
                  <div className="text-[11px] text-[rgba(141,50,50,0.7)] font-medium">{hard.total} Problems</div>
                </div>
              </div>
              
              <hr className="border-[rgba(0,0,0,0.05)] mb-5" />
              
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-3xl text-[#3D1717]">
                    {hard.completed} <span className="font-sans text-sm text-[rgba(61,23,23,0.6)] font-medium">/ {hard.total}</span>
                  </div>
                  <div className="text-xs text-[rgba(61,23,23,0.6)] mt-1 font-medium">Completed</div>
                </div>
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
                    <path stroke="rgba(141,50,50,0.15)" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" />
                    <path stroke="#8D3232" strokeDasharray={`${hard.percentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <div className="absolute font-bold text-[10px] text-[#3D1717]">{hard.percentage}%</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-[rgba(0,0,0,0.05)]">
              <Link to={`/dsa/${topic.slug}/hard`} className="w-full py-3.5 text-[#8D3232] font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors hover:bg-[rgba(141,50,50,0.04)] rounded-b-[16px]">
                View Hard Problems
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-6 p-4 md:px-5 flex flex-col md:flex-row items-center justify-between gap-4 rounded-[20px]" style={{ backgroundColor: 'rgba(122,30,30,0.04)', border: '1px solid rgba(122,30,30,0.1)' }}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm flex-shrink-0">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-burgundy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                 <circle cx="12" cy="12" r="10"></circle>
                 <circle cx="12" cy="12" r="6"></circle>
                 <circle cx="12" cy="12" r="2"></circle>
               </svg>
            </div>
            <div>
               <h4 className="font-semibold text-[15px] text-[#1C1A1A] leading-snug">Keep going! Consistency today builds mastery tomorrow.</h4>
               <p className="text-[#655D5D] text-xs mt-0.5">Solve problems regularly and track your progress.</p>
            </div>
          </div>
          <button 
            onClick={() => navigate(topic.problems.length > 0 ? `/dsa/${topic.slug}/${topic.problems[0].difficulty}/${topic.problems[0].slug}` : `/dsa/${topic.slug}`)}
            className="w-full md:w-auto px-5 py-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-transform hover:-translate-y-0.5 shadow-sm"
            style={{ backgroundColor: 'rgba(122,30,30,0.08)', color: 'var(--color-burgundy)', border: '1px solid rgba(122,30,30,0.15)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-burgundy)"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Continue Your Session
          </button>
        </div>
      </div>
    </div>
  );
}
