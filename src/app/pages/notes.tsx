import { useState } from 'react';
import { DailyNotesView } from '../components/daily-notes-view';
import type { DailyNote, User } from '../types';
import { mockNotes } from '../data/mockData';
import { toast } from 'sonner';

interface NotesPageProps {
  user: User;
}

export default function NotesPage({ user }: NotesPageProps) {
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
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Seguimiento Comercial</h1>
        <p className="mt-2 text-sm text-slate-600">
          {user.name}, registra notas diarias y hallazgos relevantes para mantener contexto sobre tus comercios.
        </p>
      </div>
      <DailyNotesView notes={notes} onAddNote={handleAddNote} />
    </div>
  );
}
