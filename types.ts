export enum AppView {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  FORM_MATERIALS = 'FORM_MATERIALS',
  FORM_ACTIVITIES = 'FORM_ACTIVITIES',
  FORM_VOLTAGES = 'FORM_VOLTAGES',
  FORM_PHOTOS = 'FORM_PHOTOS',
  SUMMARY = 'SUMMARY'
}

export interface Material {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface VoltageData {
  l1n: string;
  l2n: string;
  l3n: string;
  l1l2: string;
  l2l3: string;
  l3l1: string;
}

export interface Activity {
  id: string;
  description: string;
  completed: boolean;
}

export interface InstallationData {
  id: string;
  clientName: string;
  address: string;
  materials: Material[];
  activities: Activity[];
  voltages: VoltageData;
  photoPreviewUrl: string | null;
  notes: string;
  aiSummary?: string;
}

export const INITIAL_MATERIALS: Material[] = [
  { id: '1', name: 'Medidor Monofásico', quantity: 0, unit: 'unid' },
  { id: '2', name: 'Cable Concéntrico 2x6', quantity: 0, unit: 'm' },
  { id: '3', name: 'Caja de Medidor', quantity: 0, unit: 'unid' },
  { id: '4', name: 'Interruptor Termomagnético', quantity: 0, unit: 'unid' },
  { id: '5', name: 'Conectores de Compresión', quantity: 0, unit: 'unid' },
  { id: '6', name: 'Cinta Aislante', quantity: 0, unit: 'rollo' },
];

export const INITIAL_ACTIVITIES: Activity[] = [
  { id: 'a1', description: 'Inspección de seguridad inicial', completed: false },
  { id: 'a2', description: 'Desconexión de suministro', completed: false },
  { id: 'a3', description: 'Instalación de caja de medidor', completed: false },
  { id: 'a4', description: 'Cableado y conexionado', completed: false },
  { id: 'a5', description: 'Pruebas de tensión', completed: false },
  { id: 'a6', description: 'Sellado de medidor', completed: false },
];