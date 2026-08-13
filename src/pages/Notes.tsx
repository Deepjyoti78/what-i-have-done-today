import { useState } from 'react';
import { useApp } from '../store/useStore';

export default function Notes() {
  const { state, dispatch } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    dispatch({
      type: 'ADD_NOTE',
      payload: { title: newTitle.trim(), content: newContent.trim() },
    });
    setNewTitle('');
    setNewContent('');
    setShowAddForm(false);
  };

  const handleUpdate = (note: typeof state.notes[0]) => {
    dispatch({ type: 'UPDATE_NOTE', payload: note });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-2xl font-normal mb-2"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
          >
            Notes
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Quick thoughts and reminders.
          </p>
        </div>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[var(--radius-sm)] transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--color-burgundy)',
              color: 'var(--color-cream)',
              border: 'none',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Note
          </button>
        )}
      </div>

      {/* Add form */}
      {showAddForm && (
        <div
          className="mb-6 p-5 rounded-[var(--radius-card)] animate-slide-down"
          style={{
            border: '1px dashed var(--color-beige-dark)',
            backgroundColor: 'var(--color-surface-elevated)',
          }}
        >
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Note title"
            autoFocus
            className="w-full px-3 py-2 text-sm font-medium mb-3 rounded-[var(--radius-sm)] outline-none"
            style={{
              border: '1px solid var(--color-beige-dark)',
              backgroundColor: 'var(--color-cream)',
              color: 'var(--color-text-dark)',
            }}
          />
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Write your note..."
            rows={4}
            className="w-full px-3 py-2 text-sm mb-3 rounded-[var(--radius-sm)] outline-none resize-none"
            style={{
              border: '1px solid var(--color-beige-dark)',
              backgroundColor: 'var(--color-cream)',
              color: 'var(--color-text-dark)',
            }}
          />
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="px-4 py-2 text-xs font-medium rounded-[var(--radius-sm)]"
              style={{ backgroundColor: 'var(--color-burgundy)', color: 'var(--color-cream)', border: 'none' }}
            >
              Save Note
            </button>
            <button
              onClick={() => { setShowAddForm(false); setNewTitle(''); setNewContent(''); }}
              className="px-3 py-2 text-xs rounded-[var(--radius-sm)]"
              style={{ color: 'var(--color-text-muted)', border: '1px solid var(--color-beige-dark)', background: 'none' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Notes list */}
      {state.notes.length === 0 && !showAddForm ? (
        <div className="text-center py-16">
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            No notes yet. Start writing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {state.notes
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
            .map((note) => (
              <div
                key={note.id}
                className="p-4 rounded-[var(--radius-card)] group"
                style={{
                  border: '1px solid var(--color-beige-dark)',
                  backgroundColor: 'var(--color-surface-elevated)',
                }}
              >
                {editingId === note.id ? (
                  <div>
                    <input
                      type="text"
                      value={note.title}
                      onChange={(e) => {
                        const updated = { ...note, title: e.target.value };
                        dispatch({ type: 'UPDATE_NOTE', payload: updated });
                      }}
                      className="w-full px-2 py-1 text-sm font-medium mb-2 rounded-[var(--radius-sm)] outline-none"
                      style={{ border: '1px solid var(--color-beige-dark)', backgroundColor: 'var(--color-cream)', color: 'var(--color-text-dark)' }}
                    />
                    <textarea
                      value={note.content}
                      onChange={(e) => {
                        const updated = { ...note, content: e.target.value };
                        dispatch({ type: 'UPDATE_NOTE', payload: updated });
                      }}
                      rows={3}
                      className="w-full px-2 py-1 text-sm mb-2 rounded-[var(--radius-sm)] outline-none resize-none"
                      style={{ border: '1px solid var(--color-beige-dark)', backgroundColor: 'var(--color-cream)', color: 'var(--color-text-dark)' }}
                    />
                    <button
                      onClick={() => handleUpdate(note)}
                      className="px-3 py-1 text-xs font-medium rounded-[var(--radius-sm)]"
                      style={{ backgroundColor: 'var(--color-burgundy)', color: 'var(--color-cream)', border: 'none' }}
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between">
                      <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-dark)' }}>
                        {note.title}
                      </h3>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingId(note.id)}
                          className="p-1 bg-transparent border-none cursor-pointer"
                          style={{ color: 'var(--color-text-light)' }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(note.id)}
                          className="p-1 bg-transparent border-none cursor-pointer"
                          style={{ color: 'var(--color-text-light)' }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    {note.content && (
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                        {note.content.slice(0, 150)}
                        {note.content.length > 150 && '...'}
                      </p>
                    )}
                    <p className="text-[10px] mt-3" style={{ color: 'var(--color-text-light)' }}>
                      {new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
