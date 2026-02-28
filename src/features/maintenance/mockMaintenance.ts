export const serviceCostByType = [
  { type: "Oil Change", cost: 75000 },
  { type: "Brake Service", cost: 195000 },
  { type: "Tire Replacement", cost: 160000 },
  { type: "Battery Replacement", cost: 55000 },
  { type: "General Inspection", cost: 115000 },
];

export const monthlyServiceCost = [
  { month: "Oct", cost: 0 },
  { month: "Nov", cost: 0 },
  { month: "Dec", cost: 0 },
  { month: "Jan", cost: 0 },
  { month: "Feb", cost: 0 },
  { month: "Mar", cost: 0 },
];

export const vendorPerformance = [
  { name: "AutoCare Ltd", services: 20, totalCost: 144161.7 },
  { name: "Quick Fix Garage", services: 20, totalCost: 149758.685 },
  { name: "Premium Motors", services: 20, totalCost: 157521.845 },
  { name: "City Mechanics", services: 20, totalCost: 159796.101 },
];

export type ServiceType =
  | "Oil Change"
  | "Tire Replacement"
  | "Brake Service"
  | "General Inspection"
  | "Battery Replacement";

export interface ServiceRecord {
  id: string;
  date: string;
  vehicle: string;
  type: ServiceType;
  description: string;
  vendor: string;
  cost: number;
}

export const recentServiceHistory: ServiceRecord[] = [
  {
    id: "s1",
    date: "11/15/2024",
    vehicle: "KCA 100A",
    type: "Oil Change",
    description: "Oil Change performed on Toyota Corolla",
    vendor: "AutoCare Ltd",
    cost: 4701.13,
  },
  {
    id: "s2",
    date: "11/15/2024",
    vehicle: "KCA 101B",
    type: "Tire Replacement",
    description: "Tire Replacement performed on Honda Civic",
    vendor: "Quick Fix Garage",
    cost: 12418.71,
  },
  {
    id: "s3",
    date: "11/15/2024",
    vehicle: "KCA 102C",
    type: "Brake Service",
    description: "Brake Service performed on Nissan Sentra",
    vendor: "Premium Motors",
    cost: 9211.62,
  },
  {
    id: "s4",
    date: "11/15/2024",
    vehicle: "KCA 103D",
    type: "General Inspection",
    description: "General Inspection performed on Mazda 3",
    vendor: "City Mechanics",
    cost: 3216.59,
  },
  {
    id: "s5",
    date: "11/14/2024",
    vehicle: "KCA 104E",
    type: "Oil Change",
    description: "Oil Change performed on Toyota Camry",
    vendor: "AutoCare Ltd",
    cost: 5120.0,
  },
  {
    id: "s6",
    date: "11/14/2024",
    vehicle: "KCA 105F",
    type: "Battery Replacement",
    description: "Battery Replacement performed on Ford Focus",
    vendor: "Quick Fix Garage",
    cost: 8750.5,
  },
  {
    id: "s7",
    date: "11/13/2024",
    vehicle: "KCA 106G",
    type: "Tire Replacement",
    description: "Tire Replacement performed on Hyundai Elantra",
    vendor: "Premium Motors",
    cost: 14200.0,
  },
  {
    id: "s8",
    date: "11/13/2024",
    vehicle: "KCA 107H",
    type: "General Inspection",
    description: "General Inspection performed on Kia Sportage",
    vendor: "City Mechanics",
    cost: 2900.75,
  },
];
