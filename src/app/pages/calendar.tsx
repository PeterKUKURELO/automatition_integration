import { useState } from 'react';
import { CalendarView } from '../components/calendar-view';
import type { Meeting } from '../types';
import { mockMeetings } from '../data/mockData';
import { toast } from 'sonner';

export default function CalendarPage() {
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
      <CalendarView meetings={meetings} onAddMeeting={handleAddMeeting} />
    </div>
  );
}
