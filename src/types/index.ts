export interface Driver {
  id: string;
  name: string;
  phone: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  capacity: number;
  model: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  address: string;
}

export interface Route {
  id: string;
  name: string;
  driver: Driver;
  vehicle: Vehicle;
  students: Student[];
  schedule: string;
}
