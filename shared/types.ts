export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type CloudProvider = 'aws' | 'azure';
export type ServiceStatus = 'operational' | 'degraded' | 'outage';
export interface CloudService {
  id: string;
  provider: CloudProvider;
  region: string;
  name: string;
  category: 'Compute' | 'Storage' | 'Database' | 'Networking' | 'Security';
  status: ServiceStatus;
  lastUpdated: string;
  message?: string;
}
export interface StatusSummary {
  provider: CloudProvider;
  region: string;
  operational: number;
  degraded: number;
  outage: number;
  uptime24h: number; // percentage
  history: { timestamp: string; count: number }[];
}
// Minimal real-world chat example types (shared by frontend and worker)
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number; // epoch millis
}