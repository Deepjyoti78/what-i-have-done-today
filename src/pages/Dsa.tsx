import { Link } from 'react-router-dom';
import { useApp } from '../store/useStore';
import { dsaCurriculum, getTopicBySlug } from '../data/dsaCurriculum';

export default function Dsa() {
  const { state } = useApp();

  // Find Current Session
  let currentSessionProblem = null;
  let currentSessionTopic = null;

  if (state.dsaActiveSession) {
    const activeProblemId = state.dsaActiveSession.problemId;
    for (const topic of dsaCurriculum) {
      const p = topic.problems.find(prob => prob.id === activeProblemId);
      if (p) {
        currentSessionProblem = p;
        currentSessionTopic = topic;
        break;
      }
    }
  } else {
    // Find most recently worked problem
    let latestTime = 0;
    for (const [probId, progress] of Object.entries(state.dsaProgress)) {
      if (progress.lastWorkedAt) {
        const time = new Date(progress.lastWorkedAt).getTime();
        if (time > latestTime) {
          latestTime = time;
          for (const topic of dsaCurriculum) {
            const p = topic.problems.find(prob => prob.id === probId);
            if (p) {
              currentSessionProblem = p;
              currentSessionTopic = topic;
              break;
            }
          }
        }
      }
    }
  }

  // Calculate overall stats for the current session card
  let currentSessionProgressPercentage = 0;
  let currentSessionSubtopics: string[] = [];
  if (currentSessionTopic) {
    const total = currentSessionTopic.problems.length;
    const completed = currentSessionTopic.problems.filter(p => state.dsaProgress[p.id]?.status === 'completed').length;
    currentSessionProgressPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    // Display some problem titles as subtopics
    currentSessionSubtopics = currentSessionTopic.problems.slice(0, 3).map(p => p.title);
  }

  return (
    <div className="animate-fade-in pb-12">
      <div className="mb-8 border-b border-dashed border-[var(--color-divider)] pb-6 flex items-center justify-between">
        <h1 className="font-editorial text-4xl" style={{ color: 'var(--color-text-dark)' }}>
          DSA Curriculum
        </h1>
      </div>

      {/* Current Session Card */}
      {currentSessionTopic && currentSessionProblem && (
        <Link
          to={`/dsa/${currentSessionTopic.slug}/${currentSessionProblem.difficulty}/${currentSessionProblem.slug}`}
          className="mb-10 flex flex-col md:flex-row overflow-hidden rounded-[var(--radius-card)] group transition-all duration-300 hover:-translate-y-1 block relative"
          style={{
            backgroundColor: 'var(--color-surface-elevated)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card)')}
        >
          {/* Left side (35%) */}
          <div
            className="w-full md:w-[35%] flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[var(--color-border)] relative overflow-hidden"
            style={{ backgroundColor: 'rgba(122, 30, 30, 0.03)' }}
          >
            <div className="text-center relative z-10 transition-transform duration-300 group-hover:scale-105">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[15deg] overflow-hidden"
                style={{ backgroundColor: 'rgba(122, 30, 30, 0.08)', color: 'var(--color-burgundy)' }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              </div>
              <h3 className="font-editorial text-3xl leading-none mb-2" style={{ color: 'var(--color-text-dark)' }}>
                Current Session
              </h3>
              <p className="text-sm uppercase tracking-widest font-bold" style={{ color: 'var(--color-text-muted)' }}>
                {currentSessionTopic.name}
              </p>
            </div>
          </div>

          {/* Right side (65%) */}
          <div className="w-full md:w-[65%] p-6 md:p-8 flex flex-col justify-center relative">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--color-burgundy)' }}>
                {state.dsaActiveSession ? 'Running' : 'Last Active'}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium transition-transform duration-300 group-hover:-translate-x-2" style={{ color: 'var(--color-text-muted)' }}>
                  {currentSessionProgressPercentage}% completed in topic
                </span>
                {/* Hover Button */}
                <div className="absolute right-6 md:right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                  <button className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow-sm hover:opacity-90 flex items-center gap-1.5" style={{ backgroundColor: 'var(--color-burgundy)' }}>
                    Continue
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <h2 className="font-editorial text-3xl mb-1" style={{ color: 'var(--color-text-dark)' }}>
              {currentSessionProblem.title}
            </h2>
            <div className="mb-5 flex gap-2 items-center">
               <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[rgba(122,30,30,0.1)] text-[var(--color-burgundy)]">
                 {currentSessionProblem.difficulty}
               </span>
               {state.dsaProgress[currentSessionProblem.id]?.lastWorkedAt && !state.dsaActiveSession && (
                 <span className="text-xs text-[var(--color-text-muted)]">
                   Last worked {new Date(state.dsaProgress[currentSessionProblem.id].lastWorkedAt!).toLocaleDateString()}
                 </span>
               )}
            </div>

            <div className="mb-6">
              <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-beige)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${currentSessionProgressPercentage}%`, backgroundColor: 'var(--color-burgundy)' }}
                ></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {currentSessionSubtopics.map((sub, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{ backgroundColor: 'var(--color-beige)', color: 'var(--color-text-dark)', border: '1px solid rgba(138, 119, 112, 0.15)' }}
                >
                  {sub}
                </span>
              ))}
              {currentSessionTopic.problems.length > 3 && (
                <span className="px-3 py-1.5 rounded-md text-xs font-medium text-[var(--color-text-muted)]">
                  +{currentSessionTopic.problems.length - 3} more
                </span>
              )}
            </div>
          </div>
        </Link>
      )}

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dsaCurriculum.map((topic) => {
          const totalProblems = topic.problems.length;
          const completedCount = topic.problems.filter(
            (p) => state.dsaProgress[p.id]?.status === 'completed'
          ).length;
          const inProgressCount = topic.problems.filter(
            (p) => state.dsaProgress[p.id]?.status === 'in_progress'
          ).length;

          let status = 'Not started';
          let statusColor = { bg: 'rgba(138, 119, 112, 0.08)', text: 'var(--color-text-muted)', border: 'rgba(138, 119, 112, 0.2)' };
          
          if (completedCount === totalProblems && totalProblems > 0) {
            status = 'Completed';
            statusColor = { bg: 'rgba(122, 30, 30, 0.08)', text: 'var(--color-burgundy)', border: 'rgba(122, 30, 30, 0.2)' };
          } else if (completedCount > 0 || inProgressCount > 0) {
            status = 'In progress';
            statusColor = { bg: 'rgba(184, 134, 11, 0.08)', text: 'var(--color-priority-medium)', border: 'rgba(184, 134, 11, 0.2)' };
          }

          const percent = totalProblems === 0 ? 0 : Math.round((completedCount / totalProblems) * 100);

          return (
            <Link
              key={topic.id}
              to={`/dsa/${topic.slug}`}
              className="p-5 rounded-[var(--radius-card)] flex flex-col justify-between transition-shadow duration-200 block"
              style={{
                backgroundColor: 'var(--color-surface-elevated)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-card)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card)')}
            >
              <div>
                {/* Header */}
                <div className="flex items-start gap-2 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-burgundy)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  <h3 className="font-medium text-lg leading-tight" style={{ color: 'var(--color-text-dark)', fontFamily: 'var(--font-serif)' }}>
                    {topic.name}
                  </h3>
                </div>

                {/* Status Pill */}
                <div
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold mb-4"
                  style={{
                    backgroundColor: statusColor.bg,
                    color: statusColor.text,
                    border: `1px solid ${statusColor.border}`,
                  }}
                >
                  {status}
                </div>
              </div>

              {/* Bottom Progress */}
              <div>
                <div className="flex justify-between items-center mb-1 text-[11px] font-bold tracking-[0.05em] uppercase" style={{ color: 'var(--color-text-muted)' }}>
                  <span>{completedCount} / {totalProblems} problems</span>
                  <span>{percent}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-beige)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${percent}%`, backgroundColor: 'var(--color-burgundy)' }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
