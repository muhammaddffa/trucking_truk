import type { LucideIcon } from "lucide-react";


export type AlertSeverity = 'error' | 'warning' | 'info';

export interface StatData {
  label: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: string;
  color: string;
}

export interface Alert {
  id: string;
  severity: AlertSeverity;
  message: string;
  vehicleId: string;
  date: string;
}

export interface Vehicle {
  id: string;
  type: string;
  licensePlate: string;
  driver: string;
  status: 'Active' | 'In Maintenance' | 'Idle';
  odometer: string;
  fuel: string;
  service: string;
}