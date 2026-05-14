import type { CloudService, StatusSummary, ChatMessage } from './types';
const now = new Array(24).fill(0).map((_, i) => {
  const d = new Date();
  d.setHours(d.getHours() - (23 - i));
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
});
export const MOCK_SERVICES: CloudService[] = [
  // --- AZURE - West Europe (West Europe) ---
  { id: 'az-vm-we-1', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Virtual Machines (D-Series)', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-vm-we-2', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Kubernetes Service (AKS)', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-func-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Functions', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-sql-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure SQL Database', category: 'Database', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'High CPU utilization on master nodes in cluster WE-02' },
  { id: 'az-cosmos-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Cosmos DB', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-redis-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Cache for Redis', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-blob-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Blob Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-disk-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Managed Disks', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-file-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Files', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-vnet-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Virtual Network', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-lb-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Load Balancer', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-fd-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Front Door', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-kv-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure Key Vault', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-sent-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Microsoft Sentinel', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'az-waf-we', provider: 'azure', region: 'westeurope', regionDisplay: 'West Europe', name: 'Azure WAF', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  // --- AWS - Ireland (eu-west-1) ---
  { id: 'aws-ec2-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon EC2', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-fargate-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS Fargate', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-lambda-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS Lambda', category: 'Compute', status: 'outage', lastUpdated: new Date().toISOString(), message: 'Invocation timeout errors affecting regional endpoints' },
  { id: 'aws-rds-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon RDS (Multi-AZ)', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-dynamo-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon DynamoDB', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-aurora-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon Aurora', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-s3-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon S3', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-ebs-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon EBS', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-efs-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon EFS', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-vpc-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon VPC', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-route53-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon Route 53', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-cloudfront-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'Amazon CloudFront', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-iam-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS IAM', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-shield-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS Shield', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'aws-kms-ie', provider: 'aws', region: 'eu-west-1', regionDisplay: 'Ireland', name: 'AWS KMS', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  // --- OCI - Amsterdam (eu-amsterdam-1) ---
  { id: 'oci-comp-am-1', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Compute (E4 Shapes)', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-comp-am-2', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Container Instances', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-functions-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Functions', category: 'Compute', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-pdb-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Pluggable Database (PDB)', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-adb-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Autonomous Database (ATP)', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-nosql-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI NoSQL Database', category: 'Database', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-block-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Block Storage', category: 'Storage', status: 'degraded', lastUpdated: new Date().toISOString(), message: 'Increased IOPS latency on high-performance volumes' },
  { id: 'oci-obj-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Object Storage', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-fss-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI File Storage Service', category: 'Storage', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-vcn-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Virtual Cloud Network (VCN)', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-lb-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Flexible Load Balancer', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-dns-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI DNS Service', category: 'Networking', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-vault-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI Vault (KMS)', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-waf-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'OCI WAF', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
  { id: 'oci-scan-am', provider: 'oci', region: 'eu-amsterdam-1', regionDisplay: 'Amsterdam', name: 'Vulnerability Scanning', category: 'Security', status: 'operational', lastUpdated: new Date().toISOString() },
];
export const MOCK_SUMMARY: StatusSummary[] = [
  {
    provider: 'azure',
    region: 'westeurope',
    regionDisplay: 'West Europe',
    operational: 14, degraded: 1, outage: 0, uptime24h: 99.98,
    history: now.map(t => ({ timestamp: t, count: 15 - (Math.random() > 0.95 ? 1 : 0) }))
  },
  {
    provider: 'aws',
    region: 'eu-west-1',
    regionDisplay: 'Ireland',
    operational: 14, degraded: 0, outage: 1, uptime24h: 98.45,
    history: now.map(t => ({ timestamp: t, count: 15 - (Math.random() > 0.8 ? 1 : 0) }))
  },
  {
    provider: 'oci',
    region: 'eu-amsterdam-1',
    regionDisplay: 'Amsterdam',
    operational: 14, degraded: 1, outage: 0, uptime24h: 99.12,
    history: now.map(t => ({ timestamp: t, count: 15 - (Math.random() > 0.9 ? 1 : 0) }))
  }
];
export const MOCK_USERS = [{ id: 'u1', name: 'NOC Admin' }];
export const MOCK_CHATS = [{ id: 'c1', title: 'NOC Alerts' }];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'm1', chatId: 'c1', userId: 'system', text: 'Regional Consolidation Complete. Monitoring 45+ nodes across Azure (WE), AWS (IE), and OCI (AMS).', ts: Date.now() - 3600000 },
];