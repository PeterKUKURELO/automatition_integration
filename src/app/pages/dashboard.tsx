import { useState } from 'react';
import { MetricsDashboard } from '../components/metrics-dashboard';
import { TasksTable } from '../components/tasks-table';
import { TaskDetailPanel } from '../components/task-detail-panel';
import { FilterPanel } from '../components/filter-panel';
import { AddTaskForm } from '../components/add-task-form';
import { Button } from '../components/ui/button';
import { Filter, Plus } from 'lucide-react';
import type { IntegrationTask, FilterOptions } from '../types';
import { mockTasks, mockMetrics } from '../data/mockData';
import { toast } from 'sonner';

export default function Dashboard() {
  const [tasks, setTasks] = useState<IntegrationTask[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<IntegrationTask | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({});

  const handleViewTask = (task: IntegrationTask) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const handleEditTask = (task: IntegrationTask) => {
    setSelectedTask(task);
    toast.info('Función de edición en desarrollo');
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
        <div className="rounded-3xl bg-[radial-gradient(circle_at_8%_12%,rgba(201,60,245,0.32),transparent_42%),radial-gradient(circle_at_92%_88%,rgba(46,155,255,0.28),transparent_45%),linear-gradient(120deg,#140a2c_0%,#020b30_58%,#062349_100%)] p-4 md:p-6">
          <MetricsDashboard metrics={mockMetrics} />
        </div>

        <div className="space-y-6 rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_2%_8%,rgba(201,60,245,0.2),transparent_38%),radial-gradient(circle_at_98%_92%,rgba(46,155,255,0.16),transparent_42%),linear-gradient(120deg,#110a2b_0%,#041030_60%,#072347_100%)] p-4 shadow-[0_12px_35px_rgba(2,6,23,0.35)] md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Tareas de Integración</h2>
              <p className="text-sm text-slate-300">Gestiona y da seguimiento a las integraciones</p>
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
              <Button
                onClick={() => setShowAddTask(true)}
                className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
              >
                <Plus className="mr-2 h-4 w-4" />
                Agregar Integración
              </Button>
            </div>
          </div>

          {/* Tasks Table */}
          <TasksTable
            tasks={tasks}
            onViewTask={handleViewTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </div>

      {/* Panels */}
      <TaskDetailPanel
        task={selectedTask}
        open={showTaskDetail}
        onClose={() => setShowTaskDetail(false)}
        onChecklistToggle={handleChecklistToggle}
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
      />
    </div>
  );
}

