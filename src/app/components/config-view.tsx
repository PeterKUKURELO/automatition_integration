import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Settings } from 'lucide-react';
import type { AppConfig, MasterDataItem } from '../types';
import { currencySuffixMap, currencyVisualLabelMap, schemaRuleRows } from '../lib/integration-rules';

interface ConfigViewProps {
  config: AppConfig;
  onUpdateConfig?: (config: AppConfig) => void;
}

export function ConfigView({ config }: ConfigViewProps) {
  const [activeTab, setActiveTab] = useState('integrators');

  const DataTable = ({
    title,
    description,
    items,
    onAdd,
    onEdit,
    onDelete,
  }: {
    title: string;
    description: string;
    items: MasterDataItem[];
    onAdd?: () => void;
    onEdit?: (item: MasterDataItem) => void;
    onDelete?: (id: string) => void;
  }) => (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Button
            size="sm"
            onClick={onAdd}
            className="bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white hover:from-[#6B51EF] hover:to-[#3F6BEF]"
          >
            <Plus className="mr-2 h-4 w-4" />
            Agregar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  <Badge variant={item.active ? 'default' : 'secondary'}>
                    {item.active ? 'Activo' : 'Inactivo'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(item)}
                      className="h-8 w-8 text-gray-600 hover:bg-gray-100 hover:text-[#7B61FF]"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete?.(item.id)}
                      className="h-8 w-8 text-gray-600 hover:bg-gray-100 hover:text-[#FF4D4F]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#7B61FF] to-[#4F7BFF]">
          <Settings className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Configuración</h2>
          <p className="text-sm text-gray-500">Administra los datos maestros del sistema</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="integrators">Integradores</TabsTrigger>
          <TabsTrigger value="commercials">Comerciales</TabsTrigger>
          <TabsTrigger value="environments">Ambientes</TabsTrigger>
          <TabsTrigger value="schemas">Esquemas</TabsTrigger>
          <TabsTrigger value="currencies">Monedas</TabsTrigger>
          <TabsTrigger value="statuses">Estados</TabsTrigger>
        </TabsList>

        <TabsContent value="integrators" className="mt-6">
          <DataTable
            title="Integradores"
            description="Gestiona los integradores del sistema"
            items={config.integrators}
            onAdd={() => alert('Agregar integrador')}
            onEdit={(item) => alert(`Editar: ${item.name}`)}
            onDelete={(id) => alert(`Eliminar: ${id}`)}
          />
        </TabsContent>

        <TabsContent value="commercials" className="mt-6">
          <DataTable
            title="Comerciales"
            description="Gestiona los comerciales del sistema"
            items={config.commercials}
            onAdd={() => alert('Agregar comercial')}
            onEdit={(item) => alert(`Editar: ${item.name}`)}
            onDelete={(id) => alert(`Eliminar: ${id}`)}
          />
        </TabsContent>

        <TabsContent value="environments" className="mt-6">
          <DataTable
            title="Ambientes"
            description="Gestiona los ambientes disponibles"
            items={config.environments}
            onAdd={() => alert('Agregar ambiente')}
            onEdit={(item) => alert(`Editar: ${item.name}`)}
            onDelete={(id) => alert(`Eliminar: ${id}`)}
          />
        </TabsContent>

        <TabsContent value="schemas" className="mt-6">
          <div className="space-y-6">
            <DataTable
              title="Esquemas de Integración"
              description="Gestiona los esquemas de integración disponibles"
              items={config.schemas}
              onAdd={() => alert('Agregar esquema')}
              onEdit={(item) => alert(`Editar: ${item.name}`)}
              onDelete={(id) => alert(`Eliminar: ${id}`)}
            />

            <Card>
              <CardHeader>
                <CardTitle>Reglas de Esquemas</CardTitle>
                <CardDescription>
                  Referencia operativa de ambiente inicial y sufijo automático usado en el nombre del comercio.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Esquema</TableHead>
                      <TableHead>Inicio</TableHead>
                      <TableHead>Sufijo</TableHead>
                      <TableHead>Regla</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schemaRuleRows.map((rule) => (
                      <TableRow key={rule.schema}>
                        <TableCell className="font-medium">{rule.schema}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{rule.startEnvironment}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge>{rule.suffix}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{rule.note}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="currencies" className="mt-6">
          <div className="space-y-6">
            <DataTable
              title="Monedas"
              description="Gestiona las monedas soportadas"
              items={config.currencies}
              onAdd={() => alert('Agregar moneda')}
              onEdit={(item) => alert(`Editar: ${item.name}`)}
              onDelete={(id) => alert(`Eliminar: ${id}`)}
            />

            <Card>
              <CardHeader>
                <CardTitle>Reglas de Moneda</CardTitle>
                <CardDescription>
                  Visualización usada en el selector y sufijo corto aplicado al nombre automático.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Moneda</TableHead>
                      <TableHead>Visual</TableHead>
                      <TableHead>Sufijo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(currencySuffixMap).map(([currency, suffix]) => (
                      <TableRow key={currency}>
                        <TableCell className="font-medium">{currency}</TableCell>
                        <TableCell>{currencyVisualLabelMap[currency as keyof typeof currencyVisualLabelMap]}</TableCell>
                        <TableCell>
                          <Badge>{suffix}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="statuses" className="mt-6">
          <DataTable
            title="Estados de Tareas"
            description="Gestiona los estados de las tareas"
            items={config.taskStatuses}
            onAdd={() => alert('Agregar estado')}
            onEdit={(item) => alert(`Editar: ${item.name}`)}
            onDelete={(id) => alert(`Eliminar: ${id}`)}
          />
        </TabsContent>
      </Tabs>

      {/* System Info */}
      <Card>
        <CardHeader>
          <CardTitle>Información del Sistema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Versión:</span>
            <span className="text-sm font-medium">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Última actualización:</span>
            <span className="text-sm font-medium">10 de Marzo, 2026</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Entorno:</span>
            <Badge>Producción</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
