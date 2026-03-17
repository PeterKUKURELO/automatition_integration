import type { Environment, IntegrationSchema } from '../types';

export const availableIntegrationSchemas: IntegrationSchema[] = [
  'SDK',
  'READYPAGO',
  'VPOS',
  'FLEX',
  'PRESTASHOP',
  'WOOCOMMERCE',
  'VTEX',
];

export const schemaEnvironmentMap: Record<IntegrationSchema, Environment[]> = {
  MODAL: ['sandbox'],
  SDK: ['sandbox'],
  READYPAGO: ['production'],
  VPOS: ['sandbox'],
  FLEX: ['sandbox'],
  PRESTASHOP: ['sandbox'],
  WOOCOMMERCE: ['sandbox'],
  VTEX: ['sandbox'],
};

export const schemaSuffixMap: Partial<Record<IntegrationSchema, string>> = {
  MODAL: 'VPOS',
  SDK: 'SDK',
  VPOS: 'VPOS',
  FLEX: 'VFF',
  PRESTASHOP: 'VFF',
  WOOCOMMERCE: 'VFF',
  VTEX: 'VTEX',
  READYPAGO: 'CK',
};

export const currencySuffixMap = {
  PEN: 'S',
  USD: 'D',
} as const;

export const currencyVisualLabelMap = {
  PEN: 'S/.',
  USD: '$',
} as const;

export const schemaRuleRows = availableIntegrationSchemas.map((schema) => ({
  schema,
  startEnvironment: schemaEnvironmentMap[schema][0] === 'production' ? 'Producción' : 'Integración',
  suffix: schemaSuffixMap[schema] ?? '-',
  note:
    schema === 'VPOS'
      ? 'Usa la misma regla operativa que MODAL/VPOS2.'
      : schema === 'READYPAGO'
        ? 'Sale directo a Producción.'
        : 'Empieza siempre en Integración.',
}));
