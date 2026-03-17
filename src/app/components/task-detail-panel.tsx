import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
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
import { Building2, User, Calendar, CreditCard, DollarSign, Globe } from 'lucide-react';

interface TaskDetailPanelProps {
  task: IntegrationTask | null;
  open: boolean;
  onClose: () => void;
  onChecklistToggle?: (taskId: string, checklistType: 'integration' | 'production', itemId: string) => void;
  canUpdateChecklist?: boolean;
}

const detailCardClass =
  'border border-white/20 bg-white/8 shadow-[0_8px_24px_rgba(2,6,23,0.28)] backdrop-blur-xl';
const iconClass = 'h-4 w-4 text-slate-400';
const labelClass = 'text-xs uppercase tracking-wide text-slate-400';
const valueClass = 'font-medium text-slate-100';

export function TaskDetailPanel({ task, open, onClose, onChecklistToggle, canUpdateChecklist = false }: TaskDetailPanelProps) {
  if (!task) return null;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full overflow-y-auto border-l border-white/20 bg-[radial-gradient(circle_at_8%_10%,rgba(201,60,245,0.24),transparent_42%),radial-gradient(circle_at_90%_85%,rgba(46,155,255,0.2),transparent_45%),linear-gradient(120deg,#110a2b_0%,#041030_58%,#072347_100%)] text-slate-100 shadow-[0_24px_60px_rgba(2,6,23,0.5)] sm:max-w-xl">
        <SheetHeader className="px-5 pb-2 pt-6 sm:px-6">
          <SheetTitle className="text-2xl text-white">{task.merchantName}</SheetTitle>
          <SheetDescription className="text-slate-300">Detalles de la integracion {task.id}</SheetDescription>
        </SheetHeader>

        <div className="mt-2 space-y-6 px-5 pb-8 sm:px-6">
          <div className="flex flex-wrap gap-2">
            <Badge className={getPriorityColor(task.priority)}>
              Prioridad: {getPriorityLabel(task.priority)}
            </Badge>
            <Badge className={getEnvironmentColor(task.environment)}>
              {getEnvironmentLabel(task.environment)}
            </Badge>
            <Badge className={getStatusColor(task.status)}>
              {getStatusLabel(task.status)}
            </Badge>
            <Badge variant="outline" className="border-white/25 bg-white/5 font-mono text-slate-100">
              {task.schema}
            </Badge>
          </div>

          <Separator className="bg-white/15" />

          <Card className={detailCardClass}>
            <CardHeader>
              <CardTitle className="text-lg text-white">Informacion del Proyecto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className={iconClass} />
                <div>
                  <Label className={labelClass}>Fecha Inicio</Label>
                  <p className={valueClass}>{formatDate(task.startDate)}</p>
                </div>
              </div>
              {task.endDate && (
                <div className="flex items-center gap-2">
                  <Calendar className={iconClass} />
                  <div>
                    <Label className={labelClass}>Fecha Fin</Label>
                    <p className={valueClass}>{formatDate(task.endDate)}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <User className={iconClass} />
                <div>
                  <Label className={labelClass}>Comercial</Label>
                  <p className={valueClass}>{task.commercial}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User className={iconClass} />
                <div>
                  <Label className={labelClass}>Integrador</Label>
                  <p className={valueClass}>{task.integrator}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {task.merchantData && (
            <Card className={detailCardClass}>
              <CardHeader>
                <CardTitle className="text-lg text-white">Datos del Comercio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Building2 className={iconClass} />
                  <div>
                    <Label className={labelClass}>Razon Social</Label>
                    <p className={valueClass}>{task.merchantData.businessName}</p>
                  </div>
                </div>
                {task.merchantData.ruc && (
                  <div>
                    <Label className={labelClass}>RUC</Label>
                    <p className={valueClass}>{task.merchantData.ruc}</p>
                  </div>
                )}
                {task.merchantData.email && (
                  <div>
                    <Label className={labelClass}>Email</Label>
                    <p className={valueClass}>{task.merchantData.email}</p>
                  </div>
                )}
                {task.merchantData.phone && (
                  <div>
                    <Label className={labelClass}>Telefono</Label>
                    <p className={valueClass}>{task.merchantData.phone}</p>
                  </div>
                )}
                {task.merchantData.currency && (
                  <div className="flex items-center gap-2">
                    <DollarSign className={iconClass} />
                    <div>
                      <Label className={labelClass}>Moneda</Label>
                      <p className={valueClass}>{task.merchantData.currency}</p>
                    </div>
                  </div>
                )}
                {task.merchantData.mcc && (
                  <div className="flex items-center gap-2">
                    <Globe className={iconClass} />
                    <div>
                      <Label className={labelClass}>MCC</Label>
                      <p className={valueClass}>{task.merchantData.mcc}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {task.credentials && (
            <Card className={detailCardClass}>
              <CardHeader>
                <CardTitle className="text-lg text-white">Credenciales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {task.credentials.clientId && (
                  <div>
                    <Label className={labelClass}>Client ID</Label>
                    <p className="font-mono text-sm text-slate-100">{task.credentials.clientId}</p>
                  </div>
                )}
                {task.credentials.username && (
                  <div>
                    <Label className={labelClass}>Usuario</Label>
                    <p className={valueClass}>{task.credentials.username}</p>
                  </div>
                )}
                {task.credentials.merchantIds && (
                  <div>
                    <Label className="mb-2 block text-xs uppercase tracking-wide text-slate-400">
                      Merchant IDs por Marca
                    </Label>
                    <div className="space-y-2">
                      {task.credentials.merchantIds.visa && (
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-[#9db6ff]" />
                          <span className="text-sm font-medium text-slate-200">VISA:</span>
                          <span className="font-mono text-sm text-slate-100">{task.credentials.merchantIds.visa}</span>
                        </div>
                      )}
                      {task.credentials.merchantIds.mastercard && (
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-[#ff8ea1]" />
                          <span className="text-sm font-medium text-slate-200">Mastercard:</span>
                          <span className="font-mono text-sm text-slate-100">{task.credentials.merchantIds.mastercard}</span>
                        </div>
                      )}
                      {task.credentials.merchantIds.amex && (
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-[#7ac1ff]" />
                          <span className="text-sm font-medium text-slate-200">AMEX:</span>
                          <span className="font-mono text-sm text-slate-100">{task.credentials.merchantIds.amex}</span>
                        </div>
                      )}
                      {task.credentials.merchantIds.diners && (
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4 text-[#90d9ff]" />
                          <span className="text-sm font-medium text-slate-200">Diners:</span>
                          <span className="font-mono text-sm text-slate-100">{task.credentials.merchantIds.diners}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {task.integrationChecklist && task.integrationChecklist.length > 0 && (
            <Card className={detailCardClass}>
              <CardHeader>
                <CardTitle className="text-lg text-white">Checklist de Integracion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {task.integrationChecklist.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`integration-${item.id}`}
                        checked={item.completed}
                        disabled={!canUpdateChecklist}
                        onCheckedChange={() => onChecklistToggle?.(task.id, 'integration', item.id)}
                      />
                      <label
                        htmlFor={`integration-${item.id}`}
                        className={`flex-1 cursor-pointer text-sm ${
                          item.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                        }`}
                      >
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {task.productionChecklist && task.productionChecklist.length > 0 && (
            <Card className={detailCardClass}>
              <CardHeader>
                <CardTitle className="text-lg text-white">Checklist de Produccion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {task.productionChecklist.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`production-${item.id}`}
                        checked={item.completed}
                        disabled={!canUpdateChecklist}
                        onCheckedChange={() => onChecklistToggle?.(task.id, 'production', item.id)}
                      />
                      <label
                        htmlFor={`production-${item.id}`}
                        className={`flex-1 cursor-pointer text-sm ${
                          item.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                        }`}
                      >
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {task.notes && (
            <Card className={detailCardClass}>
              <CardHeader>
                <CardTitle className="text-lg text-white">Notas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-200">{task.notes}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
