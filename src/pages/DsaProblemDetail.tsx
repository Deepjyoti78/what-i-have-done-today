import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProblemBySlug, getTopicBySlug } from '../data/dsaCurriculum';
import { useApp } from '../store/useStore';
import type { DSAUserProgress } from '../types';

export default function DsaProblemDetail() {
  const { topicId, difficulty, problemId } = useParams();
  const navigate = useNavigate();
  const topic = getTopicBySlug(topicId || '');
  const problem = getProblemBySlug(topicId || '', problemId || '');
  const { state, dispatch } = useApp();

  const [activeTab, setActiveTab] = useState('Question');

  if (!topic || !problem) {
    return <div className="p-8">Problem not found</div>;
  }

  const progress = state.dsaProgress[problem.id] || { problemId: problem.id, status: 'not_started' };
  const isSessionActive = state.dsaActiveSession?.problemId === problem.id;
  
  // Local state for tracking session timer visualization
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSessionActive && state.dsaActiveSession) {
      interval = setInterval(() => {
        setSessionTime(
          Math.floor((new Date().getTime() - new Date(state.dsaActiveSession!.startTime).getTime()) / 1000)
        );
      }, 1000);
    } else {
      setSessionTime(0);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, state.dsaActiveSession]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleUpdate = (updates: Partial<DSAUserProgress>) => {
    dispatch({ type: 'UPDATE_DSA_PROGRESS', payload: { problemId: problem.id, ...updates } });
  };

  const tabs = ['Question', 'Brute Force', 'Optimal', 'Code', 'Mistakes', 'Notes'];

  const difficultyColors = {
    easy: 'var(--color-priority-low)',
    medium: 'var(--color-priority-medium)',
    hard: 'var(--color-burgundy)'
  };
  const color = difficultyColors[problem.difficulty as keyof typeof difficultyColors];

  return (
    <div className="animate-fade-in pb-12 relative pt-2">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Main Content (Left, 2 columns wide) */}
        <div className="lg:col-span-2 lg:-mr-16 xl:-mr-20">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-dashed border-[var(--color-divider)] pb-6 mb-8 mt-2">
            <Link to={`/dsa/${topic.slug}/${problem.difficulty}`} className="text-sm font-medium hover:underline" style={{ color: 'var(--color-text-muted)' }}>
              ← Back to {topic.name} / {problem.difficulty}
            </Link>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
              <h1 className="font-editorial text-4xl md:text-5xl" style={{ color: 'var(--color-text-dark)' }}>
                {problem.title}
              </h1>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <span 
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                    style={{ backgroundColor: `${color}1A`, color }}
                  >
                    {problem.difficulty}
                  </span>
                  <span 
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                    style={{ backgroundColor: 'var(--color-beige-dark)', color: 'var(--color-text-dark)' }}
                  >
                    {topic.name}
                  </span>
                  <select 
                    value={progress.status}
                    onChange={(e) => handleUpdate({ status: e.target.value as any })}
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ml-1 cursor-pointer outline-none border border-[var(--color-border)]"
                    style={{ 
                      backgroundColor: progress.status === 'completed' ? 'rgba(122, 30, 30, 0.1)' : progress.status === 'in_progress' ? 'rgba(184, 134, 11, 0.1)' : 'var(--color-beige)', 
                      color: progress.status === 'completed' ? 'var(--color-burgundy)' : progress.status === 'in_progress' ? 'var(--color-priority-medium)' : 'var(--color-text-muted)'
                    }}
                  >
                    <option value="not_started">Not Started</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                {progress.lastWorkedAt && (
                  <div className="flex items-center gap-1.5 text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    <span>Last worked {new Date(progress.lastWorkedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-6 mb-8 overflow-x-auto pb-1">
            {tabs.map((tab) => {
              let Icon;
              if (tab === 'Question') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>;
              else if (tab === 'Brute Force') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
              else if (tab === 'Optimal') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
              else if (tab === 'Code') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
              else if (tab === 'Mistakes') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
              else Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path></svg>;
              
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 pb-3 text-[15px] font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab
                      ? 'border-[var(--color-burgundy)] text-[var(--color-burgundy)]'
                      : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-dark)]'
                  }`}
                >
                  {Icon}
                  {tab}
                </button>
              );
            })}
          </div>
              
          {/* Content Areas */}
          <div className="min-h-[400px]">
            {activeTab === 'Question' && (
              <div className="space-y-8 animate-fade-in">
                <section>
                  <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Problem Description</h3>
                  <div className="text-[15px] leading-relaxed space-y-3 whitespace-pre-wrap" style={{ color: 'var(--color-text-dark)' }}>
                    {problem.question || "No description provided."}
                  </div>
                  
                  {problem.constraints && problem.constraints.length > 0 && (
                    <>
                      <h3 className="font-editorial text-2xl mb-4 mt-8" style={{ color: 'var(--color-text-dark)' }}>Constraints</h3>
                      <ul className="list-disc pl-5 space-y-3" style={{ color: 'var(--color-text-dark)' }}>
                        {problem.constraints.map((c, i) => (
                          <li key={i}><code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm font-mono">{c}</code></li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>
              </div>
            )}

            {['Brute Force', 'Optimal', 'Code', 'Mistakes', 'Notes'].map((tab) => {
              const key = tab === 'Brute Force' ? 'bruteForce' : tab.toLowerCase() as keyof DSAUserProgress;
              return (
                <div key={tab} className={`animate-fade-in ${activeTab === tab ? 'block' : 'hidden'} h-full flex flex-col`}>
                  <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm flex flex-col min-h-[500px]">
                    <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>{tab}</h3>
                    <textarea 
                      value={(progress[key] as string) || ''}
                      onChange={(e) => handleUpdate({ [key]: e.target.value })}
                      className="w-full bg-[var(--color-beige)] border-none rounded-md p-4 text-[15px] resize-none focus:ring-1 focus:ring-[var(--color-burgundy)] flex-grow font-mono" 
                      placeholder={`Write your ${tab.toLowerCase()} here...`}
                      style={{ color: 'var(--color-text-dark)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Sidebar (Right, 1 column wide) */}
        <div className="space-y-6 mt-2 lg:ml-8 lg:-mr-8 xl:ml-12 xl:-mr-12">
          
          {/* Current Session Card */}
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm text-center">
            <h3 className="font-semibold text-sm mb-4" style={{ color: 'var(--color-text-dark)' }}>Current Session</h3>
            
            <div className="flex items-center justify-center gap-3 mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-dark)' }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <div className="font-display text-4xl tracking-tight" style={{ color: isSessionActive ? 'var(--color-burgundy)' : 'var(--color-text-dark)' }}>
                {formatTime(isSessionActive ? sessionTime : 0)}
              </div>
            </div>

            {isSessionActive ? (
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => dispatch({ type: 'STOP_DSA_SESSION' })}
                  className="flex-1 py-3 rounded-full text-white font-medium text-sm transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                  style={{ backgroundColor: 'var(--color-burgundy)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12"></rect></svg>
                  Stop Session
                </button>
              </div>
            ) : (
              <button 
                onClick={() => dispatch({ type: 'START_DSA_SESSION', payload: problem.id })}
                disabled={!!state.dsaActiveSession}
                className="w-full py-3 mb-6 rounded-full text-white font-medium text-sm transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-burgundy)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                {state.dsaActiveSession ? 'Another Session Running' : 'Start Session'}
              </button>
            )}

            <div className="flex justify-between text-left border-t border-[var(--color-divider)] pt-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5">Attempts</p>
                <p className="text-[15px] font-semibold text-[var(--color-text-dark)]">{progress.attempts || 0}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5">Total Time</p>
                <p className="text-[15px] font-semibold text-[var(--color-text-dark)]">{formatTime(progress.totalTime || 0)}</p>
              </div>
            </div>
          </div>

          {/* Revision */}
          <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm">
            <h3 className="font-editorial text-xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Revision</h3>
            <div className="flex gap-2 mb-4">
              {['Tomorrow', '7 Days', '30 Days'].map((rev) => (
                <button
                  key={rev}
                  onClick={() => handleUpdate({ revisionDate: rev })}
                  className={`flex-1 text-xs py-2 rounded-lg font-medium transition-colors border ${progress.revisionDate === rev ? 'bg-[var(--color-burgundy)] text-white border-[var(--color-burgundy)]' : 'bg-[var(--color-beige)] text-[var(--color-text-dark)] border-transparent hover:border-[var(--color-border-light)]'}`}
                >
                  {rev}
                </button>
              ))}
            </div>
            <p className="text-sm text-[var(--color-text-dark)]">
              Scheduled for: <strong className="font-semibold">{progress.revisionDate || 'None'}</strong>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
