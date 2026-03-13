import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Plus, Calendar, User, Building2 } from 'lucide-react';
import type { DailyNote, TaskStatus } from '../types';
import { formatDateTime, getStatusColor, getStatusLabel } from '../lib/utils';
import { appConfig } from '../data/mockData';

interface DailyNotesViewProps {
  notes: DailyNote[];
  onAddNote: (note: Omit<DailyNote, 'id' | 'date'>) => void;
}

export function DailyNotesView({ notes, onAddNote }: DailyNotesViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    commercial: '',
    merchant: '',
    status: 'pending' as TaskStatus,
    content: '',
    taskId: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddNote({
      ...formData,
      createdBy: 'Current User',
    });
    setFormData({
      commercial: '',
      merchant: '',
      status: 'pending',
      content: '',
      taskId: '',
    });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Notas Diarias</h2>
          <p className="text-sm text-gray-500">Registra y revisa las notas de seguimiento</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nueva Nota
        </Button>
      </div>

      {/* Add Note Form */}
      {showForm && (
        <Card className="border-[#7B61FF]">
          <CardHeader>
            <CardTitle>Agregar Nueva Nota</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Comercial *</Label>
                  <Select
                    value={formData.commercial}
                    onValueChange={(value) => setFormData({ ...formData, commercial: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar comercial" />
                    </SelectTrigger>
                    <SelectContent>
                      {appConfig.commercials.map((commercial) => (
                        <SelectItem key={commercial.id} value={commercial.name}>
                          {commercial.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Comercio *</Label>
                  <Input
                    placeholder="Nombre del comercio"
                    value={formData.merchant}
                    onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Estado *</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as TaskStatus })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="in_progress">En Proceso</SelectItem>
                    <SelectItem value="completed">Completado</SelectItem>
                    <SelectItem value="blocked">Bloqueado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Contenido de la Nota *</Label>
                <Textarea
                  placeholder="Escribe aquí tus notas de seguimiento..."
                  rows={4}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>ID de Tarea (Opcional)</Label>
                <Input
                  placeholder="Ej: INT-001"
                  value={formData.taskId}
                  onChange={(e) => setFormData({ ...formData, taskId: e.target.value })}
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
                  Guardar Nota
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-gray-500">No hay notas registradas aún</p>
            </CardContent>
          </Card>
        ) : (
          notes.map((note) => (
            <Card key={note.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-500" />
                      <span className="font-semibold">{note.merchant}</span>
                      {note.taskId && (
                        <Badge variant="outline" className="font-mono">
                          {note.taskId}
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {note.commercial}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDateTime(note.date)}
                      </div>
                    </div>
                  </div>
                  <Badge className={getStatusColor(note.status)}>
                    {getStatusLabel(note.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{note.content}</p>
                <p className="mt-2 text-xs text-gray-500">Por: {note.createdBy}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
