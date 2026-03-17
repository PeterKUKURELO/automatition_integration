import { useMemo, useState } from 'react';
import { MetricsDashboard } from '../components/metrics-dashboard';
import { TasksTable } from '../components/tasks-table';
import { TaskDetailPanel } from '../components/task-detail-panel';
import { FilterPanel } from '../components/filter-panel';
import { AddTaskForm } from '../components/add-task-form';
import { Button } from '../components/ui/button';
import { Filter, Plus } from 'lucide-react';
import type { IntegrationTask, FilterOptions, User } from '../types';
import { mockTasks, mockMetrics } from '../data/mockData';
import { toast } from 'sonner';
import { canCreateIntegrations, canManageChecklist, canViewMetrics, getRoleLabel } from '../lib/role-access';

interface DashboardProps {
  user: User;
}

export default function Dashboard({ user }: DashboardProps) {
  const [tasks, setTasks] = useState<IntegrationTask[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<IntegrationTask | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({});
  const canCreate = canCreateIntegrations(user.role);
  const canUpdateChecklist = canManageChecklist(user.role);
  const showMetrics = canViewMetrics(user.role);

  const visibleTasks = useMemo(() => {
    if (user.role === 'admin') {
      return tasks;
    }

    if (user.role === 'commercial') {
      return tasks.filter((task) => task.commercial === user.name);
    }

    return tasks.filter((task) => task.integrator === user.name);
  }, [tasks, user]);

  const dashboardCopy = {
    admin: {
      title: 'Vista Administrativa',
      description: 'Monitorea métricas globales, tiempos y el estado general de las integraciones.',
      tableTitle: 'Panorama General de Integraciones',
      tableDescription: 'Consulta el avance completo del pipeline con foco en tiempos y desempeño operativo.',
    },
    commercial: {
      title: 'Vista Comercial',
      description: 'Registra la información del comercio y acompaña el handoff hacia el equipo técnico.',
      tableTitle: 'Integraciones de tu cartera',
      tableDescription: 'Crea nuevas solicitudes y revisa el estado de los comercios que estás gestionando.',
    },
    integrator: {
      title: 'Vista de Integración',
      description: 'Revisa la información del comercio, prepara scripts y marca el avance del checklist técnico.',
      tableTitle: 'Integraciones asignadas',
      tableDescription: 'Gestiona tus tareas técnicas y da seguimiento a los pasos de integración y producción.',
    },
  }[user.role];

  const handleViewTask = (task: IntegrationTask) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const handleEditTask = (task: IntegrationTask) => {
    setSelectedTask(task);
    toast.info(`Edición comercial en desarrollo para ${task.merchantName}`);
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      setTasks(tasks.filter((t) => t.id !== taskId));
      toast.success('Tarea eliminada exitosamente');
    }
  };

  const handleAddTask = (data: any) => {
    toast.success('Nueva integración agregada exitosamente');
    console.log('New task data:', data);
  };

  const handleChecklistToggle = (taskId: string, checklistType: 'integration' | 'production', itemId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        const checklistKey = checklistType === 'integration' ? 'integrationChecklist' : 'productionChecklist';
        const checklist = task[checklistKey];

        if (!checklist) return task;

        return {
          ...task,
          [checklistKey]: checklist.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        };
      })
    );

    // Update selected task if it's the one being modified
    if (selectedTask?.id === taskId) {
      const updatedTask = tasks.find((t) => t.id === taskId);
      if (updatedTask) {
        const checklistKey = checklistType === 'integration' ? 'integrationChecklist' : 'productionChecklist';
        const checklist = updatedTask[checklistKey];
        if (checklist) {
          setSelectedTask({
            ...updatedTask,
            [checklistKey]: checklist.map((item) =>
              item.id === itemId ? { ...item, completed: !item.completed } : item
            ),
          });
        }
      }
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="space-y-8">
        <div className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_8%_12%,rgba(201,60,245,0.32),transparent_42%),radial-gradient(circle_at_92%_88%,rgba(46,155,255,0.28),transparent_45%),linear-gradient(120deg,#140a2c_0%,#020b30_58%,#062349_100%)] p-4 shadow-[0_12px_35px_rgba(2,6,23,0.35)] md:p-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">{getRoleLabel(user.role)}</p>
              <h1 className="mt-2 text-3xl font-bold text-white">{dashboardCopy.title}</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">{dashboardCopy.description}</p>
            </div>
          </div>
          {showMetrics ? (
            <MetricsDashboard metrics={mockMetrics} />
          ) : (
            <div className="rounded-2xl border border-white/15 bg-white/8 p-5 text-slate-100 backdrop-blur-xl">
              <p className="text-sm leading-6 text-slate-200">
                {user.role === 'commercial'
                  ? 'Desde aquí puedes registrar nuevas integraciones y revisar el avance de los comercios que pertenecen a tu cartera.'
                  : 'Desde aquí puedes revisar la información ya cargada por el área comercial y avanzar con los pasos técnicos de integración.'}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-6 rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_2%_8%,rgba(201,60,245,0.2),transparent_38%),radial-gradient(circle_at_98%_92%,rgba(46,155,255,0.16),transparent_42%),linear-gradient(120deg,#110a2b_0%,#041030_60%,#072347_100%)] p-4 shadow-[0_12px_35px_rgba(2,6,23,0.35)] md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">{dashboardCopy.tableTitle}</h2>
              <p className="text-sm text-slate-300">{dashboardCopy.tableDescription}</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowFilters(true)}
                className="border-white/25 bg-white/5 text-slate-100 hover:bg-white/12 hover:text-white"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filtros
              </Button>
              {canCreate ? (
                <Button
                  onClick={() => setShowAddTask(true)}
                  className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Agregar Integración
                </Button>
              ) : null}
            </div>
          </div>

          <TasksTable
            tasks={visibleTasks}
            onViewTask={handleViewTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            canEdit={user.role === 'commercial'}
            canDelete={user.role === 'commercial'}
          />
        </div>
      </div>

      {/* Panels */}
      <TaskDetailPanel
        task={selectedTask}
        open={showTaskDetail}
        onClose={() => setShowTaskDetail(false)}
        onChecklistToggle={canUpdateChecklist ? handleChecklistToggle : undefined}
        canUpdateChecklist={canUpdateChecklist}
      />

      <FilterPanel
        open={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />

      <AddTaskForm
        open={showAddTask}
        onClose={() => setShowAddTask(false)}
        onSubmit={handleAddTask}
        currentUser={user}
      />
    </div>
  );
}
