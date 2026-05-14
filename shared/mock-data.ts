import type { CloudService, StatusSummary, ChatMessage } from './types';
const now = new Array(24).fill(0).map((_, i) => {
  const d = new Date();
  d.setHours(d.getHours() - (23 - i));
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
});
export const MOCK_SERVICES: CloudService[] = [
  // Azure - West Europe (Amsterdam Vicinity)
  { id: 'az-vm-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Virtual Machines', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-sql-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure SQL', category: 'Database', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'Connection pooling latency' },
  { id: 'az-blob-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Blob Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-kv-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Key Vault', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  // AWS - Amsterdam (eu-central-1)
  { id: 'aws-ec2-am', provider: 'aws', region: 'eu-central-1', regionDisplay: 'Amsterdam', name: 'EC2', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-s3-am', provider: 'aws', region: 'eu-central-1', regionDisplay: 'Amsterdam', name: 'S3', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-rds-am', provider: 'aws', region: 'eu-central-1', regionDisplay: 'Amsterdam', name: 'RDS', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  // AWS - Ireland (eu-west-1)
  { id: 'aws-ec2-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'EC2', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-lambda-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Lambda', category: 'Compute', status: 'outage', lastUpdated: new Date().toISOString(), message: 'Regional API endpoint timeout' },
  { id: 'aws-vpc-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'VPC', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  // OCI - Amsterdam (eu-amsterdam-1)
  { id: 'oci-comp-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Compute Instances', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-block-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Block Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-db-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Autonomous DB', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-vcn-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'VCN Networking', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  // OCI - Ireland (eu-ireland-1)
  { id: 'oci-comp-ie', provider: 'oci', region: 'eu-ireland-1', regionDisplay: 'Ireland', name: 'Compute Instances', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-obj-ie', provider: 'oci', region: 'eu-ireland-1', regionDisplay: 'Ireland', name: 'Object Storage', category: 'Storage', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'Intermittent metadata service errors' },
];
export const MOCK_SUMMARY: StatusSummary[] = [
  {
    provider: 'azure',
    region: 'westeurope',
    regionDisplay: 'West Europe (AMS)',
    operational: 3, degraded: 1, outage: 0, uptime24h: 99.95,
    history: now.map(t => ({ timestamp: t, count: 4 - (Math.random() > 0.9 ? 1 : 0) }))
  },
  {
    provider: 'aws',
    region: 'eu-central-1',
    regionDisplay: 'Amsterdam',
    operational: 3, degraded: 0, outage: 0, uptime24h: 100.0,
    history: now.map(t => ({ timestamp: t, count: 3 }))
  },
  {
    provider: 'aws',
    region: 'eu-west-1',
    regionDisplay: 'Ireland',
    operational: 2, degraded: 0, outage: 1, uptime24h: 98.20,
    history: now.map(t => ({ timestamp: t, count: 3 - (Math.random() > 0.8 ? 1 : 0) }))
  },
  {
    provider: 'oci',
    region: 'eu-amsterdam-1',
    regionDisplay: 'Amsterdam',
    operational: 4, degraded: 0, outage: 0, uptime24h: 100.0,
    history: now.map(t => ({ timestamp: t, count: 4 }))
  },
  {
    provider: 'oci',
    region: 'eu-ireland-1',
    regionDisplay: 'Ireland',
    operational: 1, degraded: 1, outage: 0, uptime24h: 99.10,
    history: now.map(t => ({ timestamp: t, count: 2 - (Math.random() > 0.9 ? 1 : 0) }))
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'NOC Admin' }];
export const MOCK_CHATS = [{ id: 'c1', title: 'NOC Alerts' }];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'm1', chatId: 'c1', userId: 'system', text: 'NOC Assistant online. Monitoring Azure, AWS, and OCI.', ts: Date.now() - 3600000 },
];