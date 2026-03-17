import { useState } from 'react';
import { CalendarView } from '../components/calendar-view';
import type { Meeting, User } from '../types';
import { mockMeetings } from '../data/mockData';
import { toast } from 'sonner';

interface CalendarPageProps {
  user: User;
}

export default function CalendarPage({ user }: CalendarPageProps) {
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings);

  const handleAddMeeting = (meetingData: Omit<Meeting, 'id'>) => {
    const newMeeting: Meeting = {
      id: `MEET-${String(meetings.length + 1).padStart(3, '0')}`,
      ...meetingData,
    };
    setMeetings([...meetings, newMeeting]);
    toast.success('Reunión programada exitosamente');
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Agenda Comercial</h1>
        <p className="mt-2 text-sm text-slate-600">
          {user.name}, programa reuniones y coordina hitos con clientes durante el proceso de integración.
        </p>
      </div>
      <CalendarView meetings={meetings} onAddMeeting={handleAddMeeting} />
    </div>
  );
}
