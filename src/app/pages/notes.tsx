import { useState } from 'react';
import { DailyNotesView } from '../components/daily-notes-view';
import type { DailyNote } from '../types';
import { mockNotes } from '../data/mockData';
import { toast } from 'sonner';

export default function NotesPage() {
  const [notes, setNotes] = useState<DailyNote[]>(mockNotes);

  const handleAddNote = (noteData: Omit<DailyNote, 'id' | 'date'>) => {
    const newNote: DailyNote = {
      id: `NOTE-${String(notes.length + 1).padStart(3, '0')}`,
      date: new Date(),
      ...noteData,
    };
    setNotes([newNote, ...notes]);
    toast.success('Nota agregada exitosamente');
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <DailyNotesView notes={notes} onAddNote={handleAddNote} />
    </div>
  );
}
