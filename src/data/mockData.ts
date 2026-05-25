import { Route } from '../types';

export const MOCK_ROUTES: Route[] = [
  {
    id: 'R1',
    name: 'Ruta Norte - Mañana',
    schedule: '06:00 AM - 08:00 AM',
    driver: { id: 'D1', name: 'Carlos López', phone: '555-0101' },
    vehicle: { id: 'V1', plate: 'ABC-123', capacity: 15, model: 'Sprinter 2022' },
    students: [
      { id: 'S1', name: 'Ana Gómez', grade: '5to Básico', address: 'Calle 1 #123' },
      { id: 'S2', name: 'Luis Pérez', grade: '4to Básico', address: 'Av Principal 45' },
    ],
  },
  {
    id: 'R2',
    name: 'Ruta Sur - Tarde',
    schedule: '02:00 PM - 04:00 PM',
    driver: { id: 'D2', name: 'María Rosa', phone: '555-0202' },
    vehicle: { id: 'V2', plate: 'XYZ-789', capacity: 20, model: 'Transit 2021' },
    students: [
      { id: 'S3', name: 'Juan Díaz', grade: '8vo Básico', address: 'Pasaje Sol 89' },
    ],
  },
  {
    id: 'R3',
    name: 'Ruta Centro - Mañana',
    schedule: '06:30 AM - 08:00 AM',
    driver: { id: 'D3', name: 'Pedro Sánchez', phone: '555-0303' },
    vehicle: { id: 'V3', plate: 'QWE-456', capacity: 12, model: 'Hiace 2020' },
    students: [
      { id: 'S4', name: 'Sofía Reyes', grade: '1ro Medio', address: 'Av Central 100' },
      { id: 'S5', name: 'Diego M.', grade: '2do Medio', address: 'Calle 2 #456' },
      { id: 'S6', name: 'Camila T.', grade: '3ro Medio', address: 'Calle 3 #789' },
    ],
  }
];
