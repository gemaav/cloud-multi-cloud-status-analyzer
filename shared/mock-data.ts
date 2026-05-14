import type { CloudService, StatusSummary, ChatMessage } from './types';
export const MOCK_SERVICES: CloudService[] = [
  // Azure West Europe
  { id: 'az-vm-we', provider: 'azure', region: 'westeurope', name: 'Virtual Machines', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-sql-we', provider: 'azure', region: 'westeurope', name: 'Azure SQL', category: 'Database', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'Increased latency in connection pooling' },
  { id: 'az-blob-we', provider: 'azure', region: 'westeurope', name: 'Blob Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-vnet-we', provider: 'azure', region: 'westeurope', name: 'Virtual Network', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-fd-we', provider: 'azure', region: 'westeurope', name: 'Front Door', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-kv-we', provider: 'azure', region: 'westeurope', name: 'Key Vault', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-aks-we', provider: 'azure', region: 'westeurope', name: 'Azure Kubernetes Service', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-cosmos-we', provider: 'azure', region: 'westeurope', name: 'Cosmos DB', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  // AWS eu-west-1 (Ireland)
  { id: 'aws-ec2-ie', provider: 'aws', region: 'eu-west-1', name: 'EC2', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-s3-ie', provider: 'aws', region: 'eu-west-1', name: 'S3', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-rds-ie', provider: 'aws', region: 'eu-west-1', name: 'RDS', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-lambda-ie', provider: 'aws', region: 'eu-west-1', name: 'Lambda', category: 'Compute', status: 'outage', lastUpdated: new Date().toISOString(), message: 'Elevated error rates for function invocations' },
  { id: 'aws-cf-ie', provider: 'aws', region: 'eu-west-1', name: 'CloudFront', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-shield-ie', provider: 'aws', region: 'eu-west-1', name: 'Shield', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-vpc-ie', provider: 'aws', region: 'eu-west-1', name: 'VPC', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-iam-ie', provider: 'aws', region: 'eu-west-1', name: 'IAM', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
];
export const MOCK_SUMMARY: StatusSummary[] = [
  {
    provider: 'azure',
    region: 'westeurope',
    operational: 7,
    degraded: 1,
    outage: 0,
    uptime24h: 99.98,
    history: [
      { timestamp: '08:00', count: 8 },
      { timestamp: '10:00', count: 7 },
      { timestamp: '12:00', count: 8 },
      { timestamp: '14:00', count: 8 },
      { timestamp: '16:00', count: 8 },
    ]
  },
  {
    provider: 'aws',
    region: 'eu-west-1',
    operational: 7,
    degraded: 0,
    outage: 1,
    uptime24h: 98.45,
    history: [
      { timestamp: '08:00', count: 8 },
      { timestamp: '10:00', count: 8 },
      { timestamp: '12:00', count: 6 },
      { timestamp: '14:00', count: 7 },
      { timestamp: '16:00', count: 8 },
    ]
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'Admin' }];
export const MOCK_CHATS = [{ id: 'c1', title: 'System Alerts' }];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'm1', chatId: 'c1', userId: 'system', text: 'Welcome to CirsaCloud Status Chat. How can I help you today?', ts: Date.now() - 3600000 },
];