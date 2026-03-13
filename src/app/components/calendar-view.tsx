import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Badge } from './ui/badge';
import { Plus, Calendar as CalendarIcon, Clock, FileText, Users } from 'lucide-react';
import type { Meeting } from '../types';
import { formatDateTime } from '../lib/utils';

interface CalendarViewProps {
  meetings: Meeting[];
  onAddMeeting: (meeting: Omit<Meeting, 'id'>) => void;
}

export function CalendarView({ meetings, onAddMeeting }: CalendarViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [formData, setFormData] = useState({
    merchant: '',
    date: new Date(),
    purpose: '',
    notes: '',
    attendees: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMeeting({
      ...formData,
      attendees: formData.attendees.split(',').map((a) => a.trim()),
      createdBy: 'Current User',
    });
    setFormData({
      merchant: '',
      date: new Date(),
      purpose: '',
      notes: '',
      attendees: '',
    });
    setShowForm(false);
  };

  // Filter meetings for selected date
  const meetingsForSelectedDate = selectedDate
    ? meetings.filter((meeting) => {
        const meetingDate = new Date(meeting.date);
        return (
          meetingDate.getDate() === selectedDate.getDate() &&
          meetingDate.getMonth() === selectedDate.getMonth() &&
          meetingDate.getFullYear() === selectedDate.getFullYear()
        );
      })
    : [];

  // Get dates with meetings for calendar highlighting
  const datesWithMeetings = meetings.map((meeting) => new Date(meeting.date));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Calendario de Reuniones</h2>
          <p className="text-sm text-gray-500">Programa y gestiona reuniones con comercios</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nueva Reunión
        </Button>
      </div>

      {/* Add Meeting Form */}
      {showForm && (
        <Card className="border-[#7B61FF]">
          <CardHeader>
            <CardTitle>Programar Nueva Reunión</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Comercio *</Label>
                <Input
                  placeholder="Nombre del comercio"
                  value={formData.merchant}
                  onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Fecha y Hora *</Label>
                  <Input
                    type="datetime-local"
                    value={formData.date.toISOString().slice(0, 16)}
                    onChange={(e) =>
                      setFormData({ ...formData, date: new Date(e.target.value) })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Propósito *</Label>
                  <Input
                    placeholder="Ej: Revisión de avances"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Asistentes (separados por coma)</Label>
                <Input
                  placeholder="Ej: Ana García, Carlos Mendoza"
                  value={formData.attendees}
                  onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Notas</Label>
                <Textarea
                  placeholder="Notas adicionales sobre la reunión..."
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
                >
                  Guardar Reunión
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Calendar and Meetings Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Calendar */}
        <Card>
          <CardHeader>
            <CardTitle>Calendario</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                hasMeeting: datesWithMeetings,
              }}
              modifiersStyles={{
                hasMeeting: {
                  fontWeight: 'bold',
                  textDecoration: 'underline',
                  color: '#7B61FF',
                },
              }}
            />
          </CardContent>
        </Card>

        {/* Meetings for Selected Date */}
        <Card>
          <CardHeader>
            <CardTitle>
              Reuniones
              {selectedDate && ` - ${selectedDate.toLocaleDateString('es-PE')}`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {meetingsForSelectedDate.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <CalendarIcon className="mb-4 h-12 w-12 text-gray-300" />
                <p className="text-gray-500">No hay reuniones programadas para esta fecha</p>
              </div>
            ) : (
              <div className="space-y-4">
                {meetingsForSelectedDate.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="rounded-lg border border-gray-200 p-4 hover:border-[#7B61FF] hover:shadow-sm transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-semibold">{meeting.merchant}</h4>
                        <Badge variant="outline">{meeting.id}</Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>{formatDateTime(meeting.date)}</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-600">
                          <FileText className="h-4 w-4" />
                          <span>{meeting.purpose}</span>
                        </div>

                        {meeting.attendees && meeting.attendees.length > 0 && (
                          <div className="flex items-start gap-2 text-gray-600">
                            <Users className="mt-0.5 h-4 w-4" />
                            <div className="flex flex-wrap gap-1">
                              {meeting.attendees.map((attendee, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {attendee}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {meeting.notes && (
                          <div className="mt-2 rounded bg-gray-50 p-2 text-xs text-gray-700">
                            {meeting.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Upcoming Meetings */}
      <Card>
        <CardHeader>
          <CardTitle>Próximas Reuniones</CardTitle>
        </CardHeader>
        <CardContent>
          {meetings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <p className="text-gray-500">No hay reuniones programadas</p>
            </div>
          ) : (
            <div className="space-y-3">
              {meetings
                .filter((m) => new Date(m.date) >= new Date())
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 5)
                .map((meeting) => (
                  <div
                    key={meeting.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                  >
                    <div>
                      <p className="font-medium">{meeting.merchant}</p>
                      <p className="text-sm text-gray-600">{meeting.purpose}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatDateTime(meeting.date)}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {meeting.id}
                      </Badge>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
