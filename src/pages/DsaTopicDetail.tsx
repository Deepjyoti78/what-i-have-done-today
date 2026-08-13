import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DsaTopicDetail() {
  const navigate = useNavigate();
  const [sessionActive, setSessionActive] = useState(false);
  const [revision, setRevision] = useState('Tomorrow');
  const [activeTab, setActiveTab] = useState('Question');

  const tabs = ['Question', 'Brute Force', 'Optimal', 'Mistakes', 'Notes'];

  return (
    <div className="animate-fade-in pb-12 relative pt-2">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Main Content (Left, 2 columns wide) */}
        <div className="lg:col-span-2 lg:-mr-16 xl:-mr-20">
          {/* Header */}
      <div className="flex flex-col gap-4 border-b border-dashed border-[var(--color-divider)] pb-6 mb-8 mt-2">
        <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          DSA / Problem 2
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="font-editorial text-4xl md:text-5xl" style={{ color: 'var(--color-text-dark)' }}>
            Reverse Pairs
          </h1>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
              <span 
                className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: 'rgba(122, 30, 30, 0.1)', color: 'var(--color-burgundy)' }}
              >
                Hard
              </span>
              <span 
                className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: 'var(--color-beige-dark)', color: 'var(--color-text-dark)' }}
              >
                Arrays
              </span>
              <span 
                className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ml-1"
                style={{ backgroundColor: 'rgba(184, 134, 11, 0.1)', color: 'var(--color-priority-medium)' }}
              >
                In Progress
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span>Last worked 2 hours ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-6 mb-8 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          let Icon;
          if (tab === 'Question') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
          else if (tab === 'Brute Force') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
          else if (tab === 'Optimal') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
          else if (tab === 'Mistakes') Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
          else Icon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="14" x2="15" y2="14"></line><line x1="9" y1="18" x2="15" y2="18"></line><line x1="9" y1="10" x2="15" y2="10"></line></svg>;
          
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
          
      {/* Question Tab */}
          <div className={`space-y-8 animate-fade-in ${activeTab === 'Question' ? 'block' : 'hidden'}`}>
            {/* Problem */}
            <section>
            <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Problem</h3>
            <div className="text-[15px] leading-relaxed space-y-3" style={{ color: 'var(--color-text-dark)' }}>
              <p>Given an integer array <code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm">nums</code>, return the number of reverse pairs in the array.</p>
              <p>A reverse pair is a pair of indices <code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm">(i, j)</code> where:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm">i &lt; j</code> and <code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm">nums[i] &gt; 2 × nums[j]</code></li>
              </ul>
              <div className="p-4 mt-4 rounded-lg border border-[var(--color-border-light)] bg-[var(--color-surface-elevated)]">
                <p className="font-semibold text-sm mb-1">Example:</p>
                <p className="font-mono text-sm mb-2">nums = [1, 3, 2, 3, 1]</p>
                <p className="font-semibold text-sm mb-1">Answer:</p>
                <p className="font-mono text-sm">2</p>
              </div>
            </div>
            
            <h3 className="font-editorial text-2xl mb-4 mt-8" style={{ color: 'var(--color-text-dark)' }}>Constraints</h3>
            <ul className="list-disc pl-5 space-y-3" style={{ color: 'var(--color-text-dark)' }}>
              <li><code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm font-mono">1 &lt;= nums.length &lt;= 5 * 10^4</code></li>
              <li><code className="px-1.5 py-0.5 rounded bg-[var(--color-beige)] text-sm font-mono">-2^31 &lt;= nums[i] &lt;= 2^31 - 1</code></li>
            </ul>
          </section>

          <hr className="border-dashed border-[var(--color-divider)]" />

          {/* Practice Progress */}
          <section>
            <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Practice Progress</h3>
            <div className="space-y-3">
              {/* Brute Force Card */}
              <div className="flex items-center justify-between p-4 rounded-[var(--radius-card)] bg-[rgba(122,30,30,0.03)] border border-[rgba(122,30,30,0.1)]">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-[var(--color-burgundy)] text-white flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-dark)]">Brute Force</h4>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Nested loops · <code className="bg-transparent">O(N²)</code></p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-burgundy)]">Completed</span>
              </div>

              {/* Optimal Card */}
              <div className="flex items-center justify-between p-4 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-[var(--color-priority-medium)] text-[var(--color-priority-medium)] flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-priority-medium)]"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-dark)]">Optimal</h4>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Merge Sort · <code className="bg-transparent">O(N log N)</code></p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-priority-medium)]">In Progress</span>
              </div>
            </div>
          </section>

          </div>

          {/* Brute Force Tab */}
          <div className={`space-y-8 animate-fade-in ${activeTab === 'Brute Force' ? 'block' : 'hidden'}`}>
            {/* Brute Force Detailed */}
            <section>
            <h3 className="font-editorial text-2xl mb-2" style={{ color: 'var(--color-text-dark)' }}>Brute Force</h3>
            <h4 className="text-sm font-medium mb-4" style={{ color: 'var(--color-text-muted)' }}>Nested Loops — O(N²)</h4>
            
            <div className="flex gap-6 mb-4 text-sm">
              <div><strong className="text-[var(--color-text-dark)]">Time:</strong> <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">O(N²)</code></div>
              <div><strong className="text-[var(--color-text-dark)]">Space:</strong> <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">O(1)</code></div>
            </div>

            <div className="border-l-2 border-[var(--color-burgundy)] pl-4 py-1 mb-6" style={{ backgroundColor: 'rgba(122,30,30,0.02)' }}>
              <p className="text-[14px] italic" style={{ color: 'var(--color-text-dark)' }}>
                Check every possible pair <code className="bg-transparent">(i, j)</code> where <code className="bg-transparent">i &lt; j</code>. If <code className="bg-transparent">nums[i] &gt; 2 × nums[j]</code>, increment the count.
              </p>
            </div>

            <pre className="p-4 rounded-lg bg-[#FAF7F2] border border-[var(--color-border-light)] overflow-x-auto text-[13px] font-mono leading-relaxed mb-4">
              <code style={{ color: '#333' }}>
<span style={{ color: '#7A1E1E' }}>int</span> countPairs(<span style={{ color: '#7A1E1E' }}>vector</span>&lt;<span style={{ color: '#7A1E1E' }}>int</span>&gt;&amp; arr) {'{\n'}
    <span style={{ color: '#7A1E1E' }}>int</span> n = arr.size();{'\n'}
    <span style={{ color: '#7A1E1E' }}>int</span> cnt = 0;{'\n\n'}
    <span style={{ color: '#7A1E1E' }}>for</span> (<span style={{ color: '#7A1E1E' }}>int</span> i = 0; i &lt; n; i++) {'{\n'}
        <span style={{ color: '#7A1E1E' }}>for</span> (<span style={{ color: '#7A1E1E' }}>int</span> j = i + 1; j &lt; n; j++) {'{\n'}
            <span style={{ color: '#7A1E1E' }}>if</span> (arr[i] &gt; 2LL * arr[j]) {'{\n'}
                cnt++;{'\n'}
            {'}\n'}
        {'}\n'}
    {'}\n\n'}
    <span style={{ color: '#7A1E1E' }}>return</span> cnt;{'\n'}
{'}'}
              </code>
            </pre>

            <h5 className="font-semibold text-sm mb-2" style={{ color: 'var(--color-burgundy)' }}>Why it fails</h5>
            <p className="text-sm" style={{ color: 'var(--color-text-dark)' }}>
              For <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">N = 5 × 10⁴</code>, <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">O(N²)</code> requires roughly <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">2.5 × 10⁹</code> pair checks, which is too slow.
            </p>
          </section>

          </div>

          {/* Optimal Tab */}
          <div className={`space-y-8 animate-fade-in ${activeTab === 'Optimal' ? 'block' : 'hidden'}`}>
            {/* Optimal Approach */}
            <section>
            <h3 className="font-editorial text-2xl mb-2" style={{ color: 'var(--color-text-dark)' }}>Optimal Approach</h3>
            <h4 className="text-sm font-medium mb-4" style={{ color: 'var(--color-text-muted)' }}>Merge Sort — O(N log N)</h4>
            
            <div className="flex gap-6 mb-4 text-sm">
              <div><strong className="text-[var(--color-text-dark)]">Time:</strong> <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">O(N log N)</code></div>
              <div><strong className="text-[var(--color-text-dark)]">Space:</strong> <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs">O(N)</code></div>
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-[15px] mb-6" style={{ color: 'var(--color-text-dark)' }}>
              <li>Divide the array into two halves.</li>
              <li>Recursively count reverse pairs in the left half.</li>
              <li>Recursively count reverse pairs in the right half.</li>
              <li>Count reverse pairs between the two sorted halves.</li>
              <li>Merge the two halves.</li>
            </ol>

            <div className="border-l-2 border-[var(--color-priority-medium)] pl-4 py-1 mb-6" style={{ backgroundColor: 'rgba(184, 134, 11, 0.05)' }}>
              <p className="text-[14px] italic font-medium" style={{ color: 'var(--color-text-dark)' }}>
                Because both halves are sorted, we can use two pointers to count valid reverse pairs without checking every pair individually.
              </p>
            </div>

            {/* Placeholder for Optimal Code */}
            <div className="p-6 rounded-lg border-2 border-dashed border-[var(--color-border)] bg-[var(--color-beige)] text-center text-[var(--color-text-muted)] italic text-sm">
              Code area: Write your optimal solution here...
            </div>
          </section>

          <hr className="border-dashed border-[var(--color-divider)]" />

          {/* Key Insight */}
          <section>
            <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>What to Remember</h3>
            <div className="p-5 rounded-[var(--radius-card)] bg-[#FAF7F2] border border-[var(--color-border-light)] shadow-sm text-sm space-y-4" style={{ color: 'var(--color-text-dark)' }}>
              <p>
                The important part is not the merge itself. The trick is <strong style={{ color: 'var(--color-burgundy)' }}>counting cross-half reverse pairs before merging</strong> while both halves are already sorted.
              </p>
              <p>
                When checking <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs font-mono">nums[i] &gt; 2 × nums[j]</code>, you must use <code className="bg-[var(--color-beige)] px-1 py-0.5 rounded text-xs font-mono">2LL * nums[j]</code> to avoid integer overflow in C++.
              </p>
            </div>
          </section>
          </div>

          {/* Mistakes Tab */}
          <div className={`animate-fade-in ${activeTab === 'Mistakes' ? 'block' : 'hidden'}`}>
            <section>
              <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm">
                <h3 className="font-editorial text-2xl mb-3" style={{ color: 'var(--color-text-dark)' }}>Mistakes</h3>
                <p className="text-[15px] text-[var(--color-text-muted)] italic mb-4">No mistakes recorded yet.</p>
                <button className="text-sm font-bold uppercase tracking-widest text-[var(--color-burgundy)] hover:opacity-70 transition-opacity mt-2">
                  + Add Mistake
                </button>
              </div>
            </section>
          </div>

          {/* Notes Tab */}
          <div className={`animate-fade-in ${activeTab === 'Notes' ? 'block' : 'hidden'}`}>
            <section>
              <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm flex flex-col h-[500px]">
                <h3 className="font-editorial text-2xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Notes</h3>
                <textarea 
                  className="w-full bg-[var(--color-beige)] border-none rounded-md p-4 text-[15px] resize-none focus:ring-1 focus:ring-[var(--color-burgundy)] flex-grow" 
                  placeholder="Write what you understood, what confused you, or what you want to remember..."
                  style={{ color: 'var(--color-text-dark)' }}
                ></textarea>
              </div>
            </section>
          </div>

        </div>

        {/* Sidebar (Right, 1 column wide) */}
        <div className="space-y-6 mt-2 lg:ml-8 lg:-mr-8 xl:ml-12 xl:-mr-12">
          
          {/* Current Session Card */}
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm text-center">
            <h3 className="font-semibold text-sm mb-4" style={{ color: 'var(--color-text-dark)' }}>Current Session</h3>
            
            <div className="flex items-center justify-center gap-3 mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-dark)' }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <div className="font-display text-4xl tracking-tight" style={{ color: sessionActive ? 'var(--color-burgundy)' : 'var(--color-text-dark)' }}>
                00:00:00
              </div>
            </div>

            {sessionActive ? (
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => setSessionActive(false)}
                  className="flex-1 py-2.5 rounded-full border-2 font-medium text-sm transition-colors"
                  style={{ borderColor: 'var(--color-burgundy)', color: 'var(--color-burgundy)' }}
                >
                  Pause
                </button>
                <button 
                  onClick={() => setSessionActive(false)}
                  className="flex-1 py-2.5 rounded-full text-white font-medium text-sm transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                  style={{ backgroundColor: 'var(--color-burgundy)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12"></rect></svg>
                  Finish Session
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setSessionActive(true)}
                className="w-full py-3 mb-6 rounded-full text-white font-medium text-sm transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--color-burgundy)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                Start Session
              </button>
            )}

            <div className="flex justify-between text-left border-t border-[var(--color-divider)] pt-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5">Attempts</p>
                <p className="text-[15px] font-semibold text-[var(--color-text-dark)]">2</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5">Total Time</p>
                <p className="text-[15px] font-semibold text-[var(--color-text-dark)]">01:45:00</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5">Status</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-priority-medium)]"></div>
                  <p className="text-sm font-medium text-[var(--color-priority-medium)]">In Progress</p>
                </div>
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
                  onClick={() => setRevision(rev)}
                  className={`flex-1 text-xs py-2 rounded-lg font-medium transition-colors border ${revision === rev ? 'bg-[var(--color-burgundy)] text-white border-[var(--color-burgundy)]' : 'bg-[var(--color-beige)] text-[var(--color-text-dark)] border-transparent hover:border-[var(--color-border-light)]'}`}
                >
                  {rev}
                </button>
              ))}
            </div>
            <p className="text-sm text-[var(--color-text-dark)]">
              Scheduled for: <strong className="font-semibold">{revision}</strong>
            </p>
          </div>

          {/* Session History */}
          <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-sm">
            <h3 className="font-editorial text-xl mb-4" style={{ color: 'var(--color-text-dark)' }}>Session History</h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between cursor-pointer group">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-burgundy)] mb-0.5">Today</p>
                  <p className="text-xs text-[var(--color-text-muted)]">In Progress</p>
                </div>
                <svg className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-dark)] transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </li>
              <li className="flex items-center justify-between cursor-pointer group">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-dark)] mb-0.5">Aug 2, 2026</p>
                  <p className="text-xs text-[var(--color-text-muted)]">01:45:00 · 2 attempts</p>
                </div>
                <svg className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-dark)] transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
