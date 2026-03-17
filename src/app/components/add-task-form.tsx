import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import type { IntegrationSchema, Environment, Priority, User } from '../types';
import { appConfig } from '../data/mockData';
import { CreditCard, Layers3, Sparkles } from 'lucide-react';
import {
  availableIntegrationSchemas,
  currencySuffixMap,
  schemaEnvironmentMap,
  schemaSuffixMap,
} from '../lib/integration-rules';

interface AddTaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  currentUser: User;
}

export function AddTaskForm({ open, onClose, onSubmit, currentUser }: AddTaskFormProps) {
  const [selectedSchema, setSelectedSchema] = useState<IntegrationSchema | ''>('');
  const [formData, setFormData] = useState({
    merchantName: '',
    commercial: currentUser.role === 'commercial' ? currentUser.name : '',
    integrator: '',
    priority: 'medium' as Priority,
    environment: 'sandbox' as Environment,
    currency: 'PEN',
    taxId: '',
    taxIdentificationDocument: 'RUC',
    enabledPaymentMethods: {
      card: false,
      yape: false,
      pagoefectivo: false,
      qr: false,
      cuotealo: false,
      bankTransfer: false,
    },
    enabledCardBrands: {
      visa: false,
      mastercard: false,
      amex: false,
      diners: false,
    },
    visaAcquirer: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchema || merchantNamePreview.trim().length > 20) return;
    onSubmit({
      ...formData,
      merchantName: merchantNamePreview,
      schema: selectedSchema,
      tax_id: formData.taxId,
      tax_identification_document: formData.taxIdentificationDocument,
      enabled_payment_methods: Object.entries(formData.enabledPaymentMethods)
        .filter(([, enabled]) => enabled)
        .map(([method]) => method),
      enabled_card_brands: Object.entries(formData.enabledCardBrands)
        .filter(([, enabled]) => enabled)
        .map(([brand]) => brand),
      visa_acquirer: formData.enabledCardBrands.visa ? formData.visaAcquirer : '',
      card_processors: Object.fromEntries(
        Object.entries(formData.enabledCardBrands)
          .filter(([, enabled]) => enabled)
          .map(([brand]) => [brand, cardProcessorByBrand[brand as keyof typeof cardProcessorByBrand]])
      ),
      merchant_ids_preview: Object.fromEntries(
        Object.entries(formData.enabledCardBrands)
          .filter(([, enabled]) => enabled)
          .map(([brand]) => [brand, merchantIdByBrand[brand as keyof typeof merchantIdByBrand]])
      ),
    });
    onClose();
  };

  const schemas: IntegrationSchema[] = availableIntegrationSchemas;
  const sectionClass =
    'rounded-2xl border border-white/14 bg-white/8 p-4 shadow-[0_14px_36px_rgba(2,6,23,0.24)] backdrop-blur-xl';
  const fieldClass =
    'border-white/12 bg-white/8 text-slate-50 placeholder:text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] focus-visible:border-[#7ea0ff]/70 focus-visible:ring-[#7ea0ff]/20';
  const selectContentClass = 'border-white/10 bg-[#0c1733]/95 text-slate-100 backdrop-blur-xl';
  const selectItemClass = 'focus:bg-white/10 focus:text-white';
  const paymentMethodCards = [
    { key: 'card', label: 'Card' },
    { key: 'yape', label: 'Yape' },
    { key: 'pagoefectivo', label: 'PagoEfectivo' },
    { key: 'qr', label: 'QR' },
    { key: 'cuotealo', label: 'Cuotéalo' },
    { key: 'bankTransfer', label: 'Bank Transfer' },
  ] as const;
  const cardBrandCards = [
    { key: 'visa', label: 'Visa' },
    { key: 'mastercard', label: 'Mastercard' },
    { key: 'amex', label: 'Amex' },
    { key: 'diners', label: 'Diners' },
  ] as const;
  const visaAcquirerOptions = ['Alignet', 'Niubiz'];
  const availableEnvironments = selectedSchema ? schemaEnvironmentMap[selectedSchema] : [];
  const isEnvironmentLocked = availableEnvironments.length === 1;
  const environmentPlaceholder = selectedSchema ? 'Seleccionar ambiente' : 'Selecciona primero un esquema';
  const schemaSuffix = selectedSchema ? (schemaSuffixMap[selectedSchema] ?? '') : '';
  const currencySuffix = currencySuffixMap[formData.currency as keyof typeof currencySuffixMap] ?? '';
  const merchantNameSuffixParts = [schemaSuffix, currencySuffix].filter(Boolean);
  const merchantNameSuffix = merchantNameSuffixParts.length > 0 ? ` ${merchantNameSuffixParts.join(' ')}` : '';
  const maxBaseMerchantNameLength = Math.max(0, 20 - merchantNameSuffix.length);
  const merchantNamePreview = `${formData.merchantName}${merchantNameSuffix}`;
  const cardProcessorByBrand = {
    visa: formData.visaAcquirer || 'Pendiente',
    mastercard: 'Alignet',
    amex: 'Niubiz',
    diners: 'Niubiz',
  } as const;
  const getMerchantIdByProcessor = (processor: string) => {
    if (!formData.taxId) return '';
    return processor === 'Alignet' ? `${formData.taxId}001` : processor === 'Niubiz' ? '333372205' : '';
  };
  const merchantIdByBrand = {
    visa: getMerchantIdByProcessor(cardProcessorByBrand.visa),
    mastercard: getMerchantIdByProcessor(cardProcessorByBrand.mastercard),
    amex: getMerchantIdByProcessor(cardProcessorByBrand.amex),
    diners: getMerchantIdByProcessor(cardProcessorByBrand.diners),
  } as const;

  const trimMerchantName = (value: string, suffixLength: number) => {
    const limit = Math.max(0, 20 - suffixLength);
    return value.slice(0, limit);
  };

  const togglePaymentMethod = (method: keyof typeof formData.enabledPaymentMethods, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      enabledPaymentMethods: {
        ...prev.enabledPaymentMethods,
        [method]: checked,
      },
      enabledCardBrands:
        method === 'card' && !checked
          ? {
              visa: false,
              mastercard: false,
              amex: false,
              diners: false,
            }
          : prev.enabledCardBrands,
      visaAcquirer: method === 'card' && !checked ? '' : prev.visaAcquirer,
    }));
  };

  const toggleCardBrand = (brand: keyof typeof formData.enabledCardBrands, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      enabledCardBrands: {
        ...prev.enabledCardBrands,
        [brand]: checked,
      },
      visaAcquirer: brand === 'visa' && !checked ? '' : prev.visaAcquirer,
    }));
  };

  const handleSchemaChange = (value: string) => {
    const schema = value as IntegrationSchema;
    const nextEnvironments = schemaEnvironmentMap[schema];
    const nextEnvironment = nextEnvironments.includes(formData.environment)
      ? formData.environment
      : nextEnvironments[0];
    const nextSchemaSuffix = schemaSuffixMap[schema] ?? '';
    const nextCurrencySuffix = currencySuffixMap[formData.currency as keyof typeof currencySuffixMap] ?? '';
    const nextSuffixParts = [nextSchemaSuffix, nextCurrencySuffix].filter(Boolean);
    const nextSuffix = nextSuffixParts.length > 0 ? ` ${nextSuffixParts.join(' ')}` : '';
    const nextMerchantName = trimMerchantName(formData.merchantName, nextSuffix.length);

    setSelectedSchema(schema);
    setFormData({ ...formData, environment: nextEnvironment, merchantName: nextMerchantName });
  };

  const handleCurrencyChange = (value: string) => {
    const nextCurrency = value;
    const nextSchemaSuffix = selectedSchema ? (schemaSuffixMap[selectedSchema] ?? '') : '';
    const nextCurrencySuffix = currencySuffixMap[nextCurrency as keyof typeof currencySuffixMap] ?? '';
    const nextSuffixParts = [nextSchemaSuffix, nextCurrencySuffix].filter(Boolean);
    const nextSuffix = nextSuffixParts.length > 0 ? ` ${nextSuffixParts.join(' ')}` : '';
    const nextMerchantName = trimMerchantName(formData.merchantName, nextSuffix.length);

    setFormData({ ...formData, currency: nextCurrency, merchantName: nextMerchantName });
  };

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <SheetContent className="w-full overflow-hidden border-l border-white/20 bg-[radial-gradient(circle_at_8%_10%,rgba(201,60,245,0.24),transparent_42%),radial-gradient(circle_at_92%_14%,rgba(46,155,255,0.18),transparent_38%),radial-gradient(circle_at_78%_82%,rgba(123,97,255,0.18),transparent_34%),linear-gradient(120deg,#110a2b_0%,#041030_58%,#072347_100%)] p-0 text-slate-100 shadow-[0_24px_60px_rgba(2,6,23,0.5)] sm:max-w-2xl">
        <form onSubmit={handleSubmit} className="flex h-full flex-col">
          <SheetHeader className="border-b border-white/10 bg-white/5 px-5 pb-5 pt-6 backdrop-blur-xl sm:px-6">
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-[0_10px_30px_rgba(2,6,23,0.28)]">
              <Sparkles className="h-5 w-5 text-[#9db6ff]" />
            </div>
            <SheetTitle className="text-2xl text-white">Agregar Nueva Integración</SheetTitle>
            <SheetDescription className="max-w-lg text-slate-300">
              Registra una nueva tarea de integración con un panel más claro, consistente y listo para continuar el flujo.
            </SheetDescription>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-slate-200">
                Comercio
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-slate-200">
                Integrador
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-slate-200">
                Esquema
              </span>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5 sm:px-6">
            <div className="space-y-6">
              <div className={sectionClass}>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Datos base</p>
                    <p className="text-sm text-slate-300">Completa los campos principales para crear la integración.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/6 p-2">
                    <Layers3 className="h-4 w-4 text-slate-300" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <Label htmlFor="merchantName" className="text-slate-200">
                        Nombre del Comercio *
                      </Label>
                      <span className="text-xs text-slate-400">
                        {merchantNamePreview.length}/20
                      </span>
                    </div>
                    <Input
                      id="merchantName"
                      className={`${fieldClass} uppercase`}
                      placeholder="Ej: TechStore Perú"
                      maxLength={maxBaseMerchantNameLength}
                      value={formData.merchantName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          merchantName: trimMerchantName(e.target.value.toUpperCase(), merchantNameSuffix.length),
                        })
                      }
                      required
                    />
                    <p className="text-xs text-slate-400">
                      Nombre final: <span className="font-mono text-slate-200">{merchantNamePreview || '-'}</span>
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-slate-200">Comercial *</Label>
                      <Select
                        value={formData.commercial}
                        onValueChange={(value) => setFormData({ ...formData, commercial: value })}
                        disabled={currentUser.role === 'commercial'}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Seleccionar comercial" />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          {appConfig.commercials.map((commercial) => (
                            <SelectItem key={commercial.id} value={commercial.name} className={selectItemClass}>
                              {commercial.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {currentUser.role === 'commercial' ? (
                        <p className="text-xs text-slate-400">Se asigna automáticamente al comercial autenticado.</p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-200">Integrador *</Label>
                      <Select
                        value={formData.integrator}
                        onValueChange={(value) => setFormData({ ...formData, integrator: value })}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Seleccionar integrador" />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          {appConfig.integrators.map((integrator) => (
                            <SelectItem key={integrator.id} value={integrator.name} className={selectItemClass}>
                              {integrator.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-slate-200">Prioridad *</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          <SelectItem value="high" className={selectItemClass}>Alta</SelectItem>
                          <SelectItem value="medium" className={selectItemClass}>Media</SelectItem>
                          <SelectItem value="low" className={selectItemClass}>Baja</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-200">Esquema de Integración *</Label>
                      <Select
                        value={selectedSchema}
                        onValueChange={handleSchemaChange}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Seleccionar esquema" />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          {schemas.map((schema) => (
                            <SelectItem key={schema} value={schema} className={selectItemClass}>
                              {schema}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-slate-200">Moneda *</Label>
                      <Select
                        value={formData.currency}
                        onValueChange={handleCurrencyChange}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          {appConfig.currencies.map((currency) => (
                            <SelectItem key={currency.id} value={currency.name} className={selectItemClass}>
                              {currency.name === 'PEN' ? 'S/.' : '$'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-200">Ambiente *</Label>
                      <Select
                        value={formData.environment}
                        onValueChange={(value) => setFormData({ ...formData, environment: value as Environment })}
                        disabled={!selectedSchema || isEnvironmentLocked}
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder={environmentPlaceholder} />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          {availableEnvironments.map((environment) => (
                            <SelectItem key={environment} value={environment} className={selectItemClass}>
                              {environment === 'sandbox' ? 'Integración' : 'Producción'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-slate-400">
                        {!selectedSchema && 'El ambiente se definirá cuando elijas un esquema de integración.'}
                        {selectedSchema === 'READYPAGO' && 'READYPAGO trabaja directamente en Producción.'}
                        {selectedSchema && selectedSchema !== 'READYPAGO' && 'Los demás esquemas empiezan siempre en Integración.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={sectionClass}>
                <div className="mb-4">
                  <h3 className="font-semibold text-white">Datos del comercio</h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Registra la identificación tributaria y define qué medios de pago se habilitarán.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="taxId" className="text-slate-200">
                        RUC / Tax ID *
                      </Label>
                      <Input
                        id="taxId"
                        className={fieldClass}
                        placeholder="20507061177"
                        inputMode="numeric"
                        maxLength={11}
                        value={formData.taxId}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            taxId: e.target.value.replace(/\D/g, '').slice(0, 11),
                          })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-200">Documento tributario *</Label>
                      <Input
                        className={`${fieldClass} font-semibold`}
                        value={formData.taxIdentificationDocument}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4">
                    <div>
                      <Label className="text-slate-200">Métodos habilitados</Label>
                      <p className="mt-1 text-xs text-slate-400">
                        Selecciona qué métodos se activarán para el comercio.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {paymentMethodCards.map((method) => (
                        <label
                          key={method.key}
                          htmlFor={`payment-${method.key}`}
                          className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/8 bg-white/5 p-3 text-slate-200 transition-colors hover:bg-white/8"
                        >
                          <Checkbox
                            id={`payment-${method.key}`}
                            checked={formData.enabledPaymentMethods[method.key]}
                            onCheckedChange={(checked) => togglePaymentMethod(method.key, checked === true)}
                          />
                          <span className="text-sm font-medium">{method.label}</span>
                        </label>
                      ))}
                    </div>

                    {formData.enabledPaymentMethods.card ? (
                      <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                        <div className="mb-3">
                          <Label className="text-slate-200">Marcas habilitadas para Card</Label>
                          <p className="mt-1 text-xs text-slate-400">
                            Define qué franquicias estarán disponibles cuando Card esté habilitado.
                          </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                          {cardBrandCards.map((brand) => (
                            <div
                              key={brand.key}
                              className="rounded-xl border border-white/8 bg-white/5 p-3 text-slate-200 transition-colors hover:bg-white/8"
                            >
                              <label
                                htmlFor={`brand-${brand.key}`}
                                className="flex cursor-pointer items-center gap-3"
                              >
                                <Checkbox
                                  id={`brand-${brand.key}`}
                                  checked={formData.enabledCardBrands[brand.key]}
                                  onCheckedChange={(checked) => toggleCardBrand(brand.key, checked === true)}
                                />
                                <span className="text-sm font-medium">{brand.label}</span>
                              </label>
                              {brand.key !== 'visa' && formData.enabledCardBrands[brand.key] ? (
                                <p className="mt-2 text-xs text-slate-400">
                                  Procesadora: <span className="font-medium text-slate-200">{cardProcessorByBrand[brand.key]}</span>
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>

                        {formData.enabledCardBrands.visa ? (
                          <div className="mt-4 space-y-2">
                            <Label className="text-slate-200">Adquirencia Visa</Label>
                            <Select
                              value={formData.visaAcquirer}
                              onValueChange={(value) => setFormData({ ...formData, visaAcquirer: value })}
                            >
                              <SelectTrigger className={fieldClass}>
                                <SelectValue placeholder="Seleccionar adquirencia" />
                              </SelectTrigger>
                              <SelectContent className={selectContentClass}>
                                {visaAcquirerOptions.map((option) => (
                                  <SelectItem key={option} value={option} className={selectItemClass}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <p className="text-xs text-slate-400">
                              Selecciona la adquirencia cuando la marca Visa esté habilitada.
                            </p>
                            <p className="text-xs text-slate-400">
                              Merchant ID Visa: <span className="font-mono text-slate-200">{merchantIdByBrand.visa || '-'}</span>
                            </p>
                          </div>
                        ) : null}

                        {Object.values(formData.enabledCardBrands).some(Boolean) ? (
                          <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4">
                            <Label className="text-slate-200">Merchant IDs por Marca</Label>
                            <div className="grid gap-3 sm:grid-cols-2">
                              {cardBrandCards
                                .filter((brand) => formData.enabledCardBrands[brand.key])
                                .map((brand) => (
                                  <div key={brand.key} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 p-3">
                                    <CreditCard
                                      className={`h-5 w-5 ${
                                        brand.key === 'visa'
                                          ? 'text-[#9db6ff]'
                                          : brand.key === 'mastercard'
                                            ? 'text-[#ff8ea1]'
                                            : brand.key === 'amex'
                                              ? 'text-[#7ac1ff]'
                                              : 'text-[#90d9ff]'
                                      }`}
                                    />
                                    <div className="flex-1 space-y-1">
                                      <div className="flex items-center justify-between gap-2">
                                        <Label className="text-sm text-slate-200">{brand.label.toUpperCase()}</Label>
                                        <span className="text-xs text-slate-400">
                                          {cardProcessorByBrand[brand.key]}
                                        </span>
                                      </div>
                                      <Input
                                        className={`${fieldClass} font-mono`}
                                        value={merchantIdByBrand[brand.key]}
                                        placeholder="Completa el RUC para generarlo"
                                        readOnly
                                      />
                                    </div>
                                  </div>
                                ))}
                            </div>
                            <p className="text-xs text-slate-400">
                              Alignet usa `RUC + 001`. Niubiz usa `333372205`.
                            </p>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {selectedSchema === 'VPOS' && (
                <div className={sectionClass}>
                  <div className="mb-4">
                    <h3 className="font-semibold text-white">Configuración VPOS</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Completa las credenciales y deja visibles los checklists para seguir el avance.
                    </p>
                  </div>

                  <Separator className="mb-4 bg-white/10" />

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-slate-200">Client ID</Label>
                      <Input className={fieldClass} placeholder="modal_client_123" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="text-slate-200">Usuario</Label>
                        <Input className={fieldClass} placeholder="usuario" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-200">Password</Label>
                        <Input className={fieldClass} type="password" placeholder="********" />
                      </div>
                    </div>
                    <Tabs defaultValue="integration" className="mt-4">
                      <TabsList className="grid w-full grid-cols-2 border border-white/10 bg-white/8">
                        <TabsTrigger value="integration" className="data-[state=active]:bg-white/12 data-[state=active]:text-white">
                          Checklist Integración
                        </TabsTrigger>
                        <TabsTrigger value="production" className="data-[state=active]:bg-white/12 data-[state=active]:text-white">
                          Checklist Producción
                        </TabsTrigger>
                      </TabsList>
                      <TabsContent value="integration" className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4 pt-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="step1" />
                          <label htmlFor="step1" className="text-sm text-slate-200">
                            Definir alcance
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="step2" />
                          <label htmlFor="step2" className="text-sm text-slate-200">
                            Confirmar requisitos
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="step3" />
                          <label htmlFor="step3" className="text-sm text-slate-200">
                            Completar datos de comercio
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="step4" />
                          <label htmlFor="step4" className="text-sm text-slate-200">
                            Crear merchant
                          </label>
                        </div>
                      </TabsContent>
                      <TabsContent value="production" className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4 pt-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="prod1" />
                          <label htmlFor="prod1" className="text-sm text-slate-200">
                            Configurar credenciales de producción
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="prod2" />
                          <label htmlFor="prod2" className="text-sm text-slate-200">
                            Pruebas en producción
                          </label>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              )}

              {selectedSchema && selectedSchema !== 'VPOS' && (
                <div className={sectionClass}>
                  <h3 className="font-semibold text-white">Configuración {selectedSchema}</h3>
                  <p className="mt-2 text-sm text-slate-300">
                    La configuración específica para {selectedSchema} aparecerá aquí. Ya quedó preparado el bloque para mantener el mismo estilo visual del panel.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-white/10 bg-slate-950/35 px-5 py-4 backdrop-blur-xl sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-white/15 bg-white/6 text-slate-100 hover:bg-white/10 hover:text-white"
                onClick={onClose}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#7B61FF] to-[#4F7BFF] text-white shadow-[0_14px_30px_rgba(79,123,255,0.35)] hover:from-[#6B51EF] hover:to-[#3F6BEF]"
              >
                Guardar Integración
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
