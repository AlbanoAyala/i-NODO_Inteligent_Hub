export enum ModuleType {
  DASHBOARD = 'DASHBOARD',
  CEMENT_ANALYSIS = 'CEMENT_ANALYSIS',
  STOCK_MATERIAL = 'STOCK_MATERIAL',
  DRILLING_PLANNER = 'DRILLING_PLANNER',
  EVENT_ANALYSIS = 'EVENT_ANALYSIS'
}

export interface CementData {
  density: number;
  viscosity: number;
  yieldPoint: number;
  temperature: number;
  depth: number;
}

export interface StockItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  status: 'Critical' | 'Low' | 'Good';
}

export interface DrillingPlan {
  targetDepth: number;
  formationType: string;
  mudType: string;
  constraints: string;
}

export interface EventLog {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
}

export interface AIResponseState {
  loading: boolean;
  content: string | null;
  error: string | null;
}