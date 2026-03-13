import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import type { IntegrationSchema, Environment, Priority } from '../types';
import { appConfig } from '../data/mockData';
import { CreditCard } from 'lucide-react';

interface AddTaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function AddTaskForm({ open, onClose, onSubmit }: AddTaskFormProps) {
  const [selectedSchema, setSelectedSchema] = useState<IntegrationSchema | ''>('');
  const [formData, setFormData] = useState({
    merchantName: '',
    commercial: '',
    integrator: '',
    priority: 'medium' as Priority,
    environment: 'sandbox' as Environment,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, schema: selectedSchema });
    onClose();
  };

  const schemas: IntegrationSchema[] = ['MODAL', 'SDK', 'READYPAGO', 'VPOS', 'FLEX', 'PRESTASHOP', 'WOOCOMMERCE', 'VTEX'];

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>Agregar Nueva Integración</SheetTitle>
          <SheetDescription>Registra una nueva tarea de integración</SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="merchantName">Nombre del Comercio *</Label>
              <Input
                id="merchantName"
                placeholder="Ej: TechStore Perú"
                value={formData.merchantName}
                onChange={(e) => setFormData({ ...formData, merchantName: e.target.value })}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Comercial *</Label>
                <Select
                  value={formData.commercial}
                  onValueChange={(value) => setFormData({ ...formData, commercial: value })}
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
                <Label>Integrador *</Label>
                <Select
                  value={formData.integrator}
                  onValueChange={(value) => setFormData({ ...formData, integrator: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar integrador" />
                  </SelectTrigger>
                  <SelectContent>
                    {appConfig.integrators.map((integrator) => (
                      <SelectItem key={integrator.id} value={integrator.name}>
                        {integrator.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Prioridad *</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="low">Baja</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ambiente *</Label>
                <Select
                  value={formData.environment}
                  onValueChange={(value) => setFormData({ ...formData, environment: value as Environment })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sandbox">Integración</SelectItem>
                    <SelectItem value="production">Producción</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Esquema de Integración *</Label>
              <Select
                value={selectedSchema}
                onValueChange={(value) => setSelectedSchema(value as IntegrationSchema)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar esquema" />
                </SelectTrigger>
                <SelectContent>
                  {schemas.map((schema) => (
                    <SelectItem key={schema} value={schema}>
                      {schema}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Schema-specific configuration */}
          {selectedSchema === 'MODAL' && (
            <>
              <Separator />
              <div className="space-y-4">
                <h3 className="font-semibold">Configuración MODAL</h3>

                <div className="space-y-2">
                  <Label>Client ID</Label>
                  <Input placeholder="modal_client_123" />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Usuario</Label>
                    <Input placeholder="usuario" />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input type="password" placeholder="********" />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Merchant IDs por Marca</Label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-[#1A1F71]" />
                      <div className="flex-1 space-y-1">
                        <Label className="text-sm">VISA</Label>
                        <Input placeholder="123456" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-[#EB001B]" />
                      <div className="flex-1 space-y-1">
                        <Label className="text-sm">Mastercard</Label>
                        <Input placeholder="789012" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-[#006FCF]" />
                      <div className="flex-1 space-y-1">
                        <Label className="text-sm">AMEX</Label>
                        <Input placeholder="345678" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-[#0079BE]" />
                      <div className="flex-1 space-y-1">
                        <Label className="text-sm">Diners</Label>
                        <Input placeholder="901234" />
                      </div>
                    </div>
                  </div>
                </div>

                <Tabs defaultValue="integration" className="mt-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="integration">Checklist Integración</TabsTrigger>
                    <TabsTrigger value="production">Checklist Producción</TabsTrigger>
                  </TabsList>
                  <TabsContent value="integration" className="space-y-3 pt-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="step1" />
                      <label htmlFor="step1" className="text-sm">
                        Definir alcance
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="step2" />
                      <label htmlFor="step2" className="text-sm">
                        Confirmar requisitos
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="step3" />
                      <label htmlFor="step3" className="text-sm">
                        Completar datos de comercio
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="step4" />
                      <label htmlFor="step4" className="text-sm">
                        Crear merchant
                      </label>
                    </div>
                  </TabsContent>
                  <TabsContent value="production" className="space-y-3 pt-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="prod1" />
                      <label htmlFor="prod1" className="text-sm">
                        Configurar credenciales de producción
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="prod2" />
                      <label htmlFor="prod2" className="text-sm">
                        Pruebas en producción
                      </label>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}

          {selectedSchema && selectedSchema !== 'MODAL' && (
            <>
              <Separator />
              <div className="space-y-4">
                <h3 className="font-semibold">Configuración {selectedSchema}</h3>
                <p className="text-sm text-gray-500">
                  Configuración específica para {selectedSchema} se mostrará aquí.
                </p>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
            >
              Guardar Integración
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
