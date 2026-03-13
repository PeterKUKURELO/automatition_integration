import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import type { FilterOptions, IntegrationSchema, Environment, Priority, TaskStatus } from '../types';
import { appConfig } from '../data/mockData';

interface FilterPanelProps {
  open: boolean;
  onClose: () => void;
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FilterPanel({ open, onClose, filters, onFiltersChange }: FilterPanelProps) {
  const handleClearFilters = () => {
    onFiltersChange({});
  };

  const schemas: IntegrationSchema[] = ['MODAL', 'SDK', 'READYPAGO', 'VPOS', 'FLEX', 'PRESTASHOP', 'WOOCOMMERCE', 'VTEX'];
  const environments: Environment[] = ['sandbox', 'production'];
  const priorities: Priority[] = ['high', 'medium', 'low'];
  const statuses: TaskStatus[] = ['pending', 'in_progress', 'completed', 'blocked'];

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Filtros</SheetTitle>
          <SheetDescription>Filtra las tareas de integración</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Comercial */}
          <div className="space-y-2">
            <Label>Comercial</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar comercial" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {appConfig.commercials.map((commercial) => (
                  <SelectItem key={commercial.id} value={commercial.name}>
                    {commercial.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Integrador */}
          <div className="space-y-2">
            <Label>Integrador</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar integrador" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {appConfig.integrators.map((integrator) => (
                  <SelectItem key={integrator.id} value={integrator.name}>
                    {integrator.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Esquema */}
          <div className="space-y-2">
            <Label>Esquema de Integración</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar esquema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {schemas.map((schema) => (
                  <SelectItem key={schema} value={schema}>
                    {schema}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Ambiente */}
          <div className="space-y-2">
            <Label>Ambiente</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar ambiente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {environments.map((env) => (
                  <SelectItem key={env} value={env}>
                    {env === 'sandbox' ? 'Integración' : 'Producción'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Prioridad */}
          <div className="space-y-2">
            <Label>Prioridad</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar prioridad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {priorities.map((priority) => (
                  <SelectItem key={priority} value={priority}>
                    {priority === 'high' ? 'Alta' : priority === 'medium' ? 'Media' : 'Baja'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Estado */}
          <div className="space-y-2">
            <Label>Estado</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status === 'pending'
                      ? 'Pendiente'
                      : status === 'in_progress'
                      ? 'En Proceso'
                      : status === 'completed'
                      ? 'Completado'
                      : 'Bloqueado'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleClearFilters}
            >
              Limpiar Filtros
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
              onClick={onClose}
            >
              Aplicar Filtros
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
