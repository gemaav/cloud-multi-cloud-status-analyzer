import type { CloudService, StatusSummary, ChatMessage } from './types';
const now = new Array(24).fill(0).map((_, i) => {
  const d = new Date();
  d.setHours(d.getHours() - (23 - i));
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
});
export const MOCK_SERVICES: CloudService[] = [
  // Azure - West Europe (West Europe)
  { id: 'az-vm-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Virtual Machines', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-sql-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure SQL Database', category: 'Database', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'High CPU utilization on master nodes in cluster WE-02' },
  { id: 'az-blob-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Blob Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-vnet-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Virtual Network', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  // AWS - Ireland (eu-west-1)
  { id: 'aws-ec2-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon EC2', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-rds-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon RDS', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-s3-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon S3', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-lambda-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS Lambda', category: 'Compute', status: 'outage', lastUpdated: new Date().toISOString(), message: 'Invocation timeout errors affecting regional endpoints' },
  { id: 'aws-vpc-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon VPC', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  // OCI - Amsterdam (eu-amsterdam-1)
  { id: 'oci-pdb-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Pluggable Database (PDB)', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-adb-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Autonomous Database', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-comp-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Compute Instances', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-block-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Block Storage', category: 'Storage', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'Increased IOPS latency on high-performance volumes' },
  { id: 'oci-vcn-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Virtual Cloud Network (VCN)', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
];
export const MOCK_SUMMARY: StatusSummary[] = [
  {
    provider: 'azure',
    region: 'westeurope',
    regionDisplay: 'West Europe',
    operational: 3, degraded: 1, outage: 0, uptime24h: 99.98,
    history: now.map(t => ({ timestamp: t, count: 4 - (Math.random() > 0.95 ? 1 : 0) }))
  },
  {
    provider: 'aws',
    region: 'eu-west-1',
    regionDisplay: 'Ireland',
    operational: 4, degraded: 0, outage: 1, uptime24h: 98.45,
    history: now.map(t => ({ timestamp: t, count: 5 - (Math.random() > 0.8 ? 1 : 0) }))
  },
  {
    provider: 'oci',
    region: 'eu-amsterdam-1',
    regionDisplay: 'Amsterdam',
    operational: 4, degraded: 1, outage: 0, uptime24h: 99.12,
    history: now.map(t => ({ timestamp: t, count: 5 - (Math.random() > 0.9 ? 1 : 0) }))
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'NOC Admin' }];
export const MOCK_CHATS = [{ id: 'c1', title: 'NOC Alerts' }];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'm1', chatId: 'c1', userId: 'system', text: 'Regional Consolidation Complete. Monitoring Azure (WE), AWS (IE), and OCI (AMS).', ts: Date.now() - 3600000 },
];