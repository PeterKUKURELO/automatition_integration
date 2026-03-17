import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Eye, Edit, Trash2, ChevronLeft, ChevronRight, ExternalLink, Link2 } from 'lucide-react';
import type { IntegrationTask } from '../types';
import {
  formatDate,
  getPriorityColor,
  getEnvironmentColor,
  getStatusColor,
  getPriorityLabel,
  getEnvironmentLabel,
  getStatusLabel,
} from '../lib/utils';

interface TasksTableProps {
  tasks: IntegrationTask[];
  onViewTask: (task: IntegrationTask) => void;
  onEditTask: (task: IntegrationTask) => void;
  onDeleteTask: (taskId: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

export function TasksTable({ tasks, onViewTask, onEditTask, onDeleteTask, canEdit = false, canDelete = false }: TasksTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(tasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTasks = tasks.slice(startIndex, endIndex);

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-[0_10px_30px_rgba(2,6,23,0.35)] backdrop-blur-xl">
        <Table className="text-slate-100">
          <TableHeader>
            <TableRow className="border-white/20 bg-white/10 hover:bg-white/10">
              <TableHead className="font-semibold text-slate-200">ID (SI)</TableHead>
              <TableHead className="font-semibold text-slate-200">Fecha Inicio</TableHead>
              <TableHead className="font-semibold text-slate-200">Comercio</TableHead>
              <TableHead className="font-semibold text-slate-200">Comercial</TableHead>
              <TableHead className="font-semibold text-slate-200">Integrador</TableHead>
              <TableHead className="font-semibold text-slate-200">Esquema</TableHead>
              <TableHead className="font-semibold text-slate-200">Ambiente</TableHead>
              <TableHead className="font-semibold text-slate-200">Fecha Fin</TableHead>
              <TableHead className="font-semibold text-slate-200">Prioridad</TableHead>
              <TableHead className="font-semibold text-slate-200">Estado</TableHead>
              <TableHead className="text-right font-semibold text-slate-200">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentTasks.map((task) => (
              <TableRow key={task.id} className="border-white/10 hover:bg-white/5">
                <TableCell className="font-semibold">
                  {task.siUrl?.trim().toLowerCase().startsWith('https://') ? (
                    <a
                      href={task.siUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#6fa8ff]/45 bg-[#2f77ff]/20 px-2 py-1 text-[#b7d4ff] underline-offset-4 transition-colors hover:border-[#8bb8ff]/70 hover:text-white hover:underline"
                      title={`Abrir solicitud ${task.siCode ?? task.id}`}
                    >
                      {task.siCode ?? task.id}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : task.siUrl?.trim() ? (
                    <span
                      className="inline-flex cursor-not-allowed items-center gap-1 rounded-md border border-amber-300/35 bg-amber-400/10 px-2 py-1 text-amber-200"
                      title="La URL debe iniciar con https:// para abrirse"
                    >
                      {task.siCode ?? task.id}
                      <Link2 className="h-3.5 w-3.5" />
                    </span>
                  ) : (
                    <span
                      className="inline-flex cursor-not-allowed items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-slate-400"
                      title="Solicitud sin URL asociada"
                    >
                      {task.siCode ?? task.id}
                    </span>
                  )}
                </TableCell>
                <TableCell>{formatDate(task.startDate)}</TableCell>
                <TableCell>{task.merchantName}</TableCell>
                <TableCell>{task.commercial}</TableCell>
                <TableCell>{task.integrator}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-white/25 bg-white/5 font-mono text-slate-100">
                    {task.schema}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getEnvironmentColor(task.environment)}>
                    {getEnvironmentLabel(task.environment)}
                  </Badge>
                </TableCell>
                <TableCell>{task.endDate ? formatDate(task.endDate) : '-'}</TableCell>
                <TableCell>
                  <Badge className={getPriorityColor(task.priority)}>
                    {getPriorityLabel(task.priority)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(task.status)}>
                    {getStatusLabel(task.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewTask(task)}
                      className="h-8 w-8 text-slate-300 hover:bg-white/10 hover:text-[#7ea0ff]"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {canEdit ? (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEditTask(task)}
                        className="h-8 w-8 text-slate-300 hover:bg-white/10 hover:text-[#a78bfa]"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    ) : null}
                    {canDelete ? (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteTask(task.id)}
                        className="h-8 w-8 text-slate-300 hover:bg-white/10 hover:text-[#ff7b83]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-300">
          Mostrando {startIndex + 1} a {Math.min(endIndex, tasks.length)} de {tasks.length} tareas
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className="border-white/25 bg-white/5 text-slate-100 hover:bg-white/12 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </Button>
          <span className="text-sm text-slate-300">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="border-white/25 bg-white/5 text-slate-100 hover:bg-white/12 hover:text-white"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
