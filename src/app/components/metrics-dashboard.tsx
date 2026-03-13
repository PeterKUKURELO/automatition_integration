import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Clock, AlertCircle, CheckCircle2, TrendingUp, ListTodo, AlertTriangle } from 'lucide-react';
import type { DashboardMetrics } from '../types';

interface MetricsDashboardProps {
  metrics: DashboardMetrics;
}

export function MetricsDashboard({ metrics }: MetricsDashboardProps) {
  const priorityData = [
    { name: 'Alta', value: metrics.highPriority, color: '#FF4D4F' },
    { name: 'Media', value: metrics.mediumPriority, color: '#FFC53D' },
    { name: 'Baja', value: metrics.completed, color: '#52C41A' },
  ];

  const MetricCard = ({
    title,
    value,
    icon: Icon,
    gradient,
  }: {
    title: string;
    value: number;
    icon: React.ElementType;
    gradient: string;
  }) => (
    <Card className="overflow-hidden border border-white/20 bg-white/10 shadow-[0_8px_30px_rgba(2,6,23,0.35)] backdrop-blur-xl transition-all hover:bg-white/15">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-slate-200">{title}</CardTitle>
        <div className={`rounded-lg bg-gradient-to-br ${gradient} p-2`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-white">{value}</div>
      </CardContent>
    </Card>
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="md:col-span-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            title="Total Pendientes"
            value={metrics.totalPending}
            icon={ListTodo}
            gradient="from-[#7B61FF] to-[#4F7BFF]"
          />
          <MetricCard
            title="Prioridad Alta"
            value={metrics.highPriority}
            icon={AlertTriangle}
            gradient="from-[#FF4D4F] to-[#FF7875]"
          />
          <MetricCard
            title="Prioridad Media"
            value={metrics.mediumPriority}
            icon={AlertCircle}
            gradient="from-[#FFC53D] to-[#FFD666]"
          />
          <MetricCard
            title="Completados"
            value={metrics.completed}
            icon={CheckCircle2}
            gradient="from-[#52C41A] to-[#73D13D]"
          />
          <MetricCard
            title="Duracion Promedio"
            value={metrics.averageDuration}
            icon={TrendingUp}
            gradient="from-[#6ACB9A] to-[#5FAED9]"
          />
          <MetricCard
            title="Tareas Vencidas"
            value={metrics.overdue}
            icon={Clock}
            gradient="from-[#C93CF5] to-[#7B61FF]"
          />
        </div>
      </div>

      <div className="md:col-span-4">
        <Card className="h-full gap-3 border border-white/20 bg-white/10 shadow-[0_8px_30px_rgba(2,6,23,0.35)] backdrop-blur-xl">
          <CardHeader className="pb-0">
            <CardTitle className="text-slate-100">Distribucion por Prioridad</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
