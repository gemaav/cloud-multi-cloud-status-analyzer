export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type CloudProvider = 'aws' | 'azure' | 'oci';
export type ServiceStatus = 'operational' | 'degraded' | 'outage';
export type ServiceCategory = 'Compute' | 'Storage' | 'Database' | 'Networking' | 'Security';
export interface CloudService {
  id: string;
  provider: CloudProvider;
  region: string;
  regionDisplay?: string;
  name: string;
  category: ServiceCategory;
  status: ServiceStatus;
  lastUpdated: string;
  message?: string;
}
export interface StatusSummary {
  provider: CloudProvider;
  region: string;
  regionDisplay: string;
  operational: number;
  degraded: number;
  outage: number;
  uptime24h: number; // percentage
  history: { timestamp: string; count: number }[];
}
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