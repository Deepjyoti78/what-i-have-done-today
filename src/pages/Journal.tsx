import { useState } from 'react';
import { useApp, getJournalForDate } from '../store/useStore';

export default function Journal() {
  const { state, dispatch } = useApp();
  const existingEntry = getJournalForDate(state, state.currentDate);
  const [content, setContent] = useState(existingEntry?.content || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (existingEntry) {
      dispatch({
        type: 'UPDATE_JOURNAL',
        payload: { ...existingEntry, content },
      });
    } else {
      dispatch({
        type: 'ADD_JOURNAL',
        payload: {
          date: state.currentDate,
          content,
        },
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const today = new Date();
  const dateFormatted = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      <h1
        className="text-2xl font-normal mb-2"
        style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
      >
        Journal
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
        {dateFormatted}
      </p>

      <div
        className="rounded-[var(--radius-card)] p-6"
        style={{
          border: '1px solid var(--color-beige-dark)',
          backgroundColor: 'var(--color-surface-elevated)',
        }}
      >
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write about your day... What did you accomplish? What did you learn? How do you feel?"
          rows={12}
          className="w-full resize-none outline-none text-sm leading-relaxed"
          style={{
            backgroundColor: 'transparent',
            color: 'var(--color-text-dark)',
            fontFamily: 'var(--font-serif)',
            border: 'none',
          }}
        />

        <hr className="divider-dotted my-4" />

        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>
            {content.length} characters
          </span>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-xs animate-fade-in" style={{ color: 'var(--color-burgundy)' }}>
                ✓ Saved
              </span>
            )}
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-medium rounded-[var(--radius-sm)] transition-colors duration-200"
              style={{
                backgroundColor: 'var(--color-burgundy)',
                color: 'var(--color-cream)',
              }}
            >
              Save Entry
            </button>
          </div>
        </div>
      </div>

      {/* Previous entries */}
      {state.journals.filter((j) => j.date !== state.currentDate).length > 0 && (
        <>
          <hr className="divider-dashed my-8" />
          <h2 className="section-title mb-4">PREVIOUS ENTRIES</h2>
          <div className="space-y-3">
            {state.journals
              .filter((j) => j.date !== state.currentDate)
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 7)
              .map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 rounded-[var(--radius-card)]"
                  style={{
                    border: '1px solid var(--color-beige-dark)',
                    backgroundColor: 'var(--color-surface-elevated)',
                  }}
                >
                  <p className="text-[10px] font-semibold tracking-[0.1em] uppercase mb-2" style={{ color: 'var(--color-text-muted)' }}>
                    {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-dark)', fontFamily: 'var(--font-serif)' }}>
                    {entry.content.slice(0, 200)}
                    {entry.content.length > 200 && '...'}
                  </p>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
