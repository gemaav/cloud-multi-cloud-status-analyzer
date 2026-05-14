import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok, bad } from './core-utils';
import { MOCK_SERVICES, MOCK_SUMMARY } from "@shared/mock-data";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // CLOUD STATUS SUMMARY
  app.get('/api/status/summary', async (c) => {
    return ok(c, MOCK_SUMMARY);
  });
  // CLOUD SERVICES DIRECTORY
  app.get('/api/status/services', async (c) => {
    const provider = c.req.query('provider');
    const category = c.req.query('category');
    const search = c.req.query('search')?.toLowerCase();
    let filtered = [...MOCK_SERVICES];
    if (provider && provider !== 'all') {
      filtered = filtered.filter(s => s.provider === provider);
    }
    if (category && category !== 'all') {
      filtered = filtered.filter(s => s.category === category);
    }
    if (search) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.id.toLowerCase().includes(search) ||
        s.region.toLowerCase().includes(search)
      );
    }
    return ok(c, filtered);
  });
  // CHAT QUERY ENDPOINT
  app.post('/api/chat/query', async (c) => {
    try {
      const body = await c.req.json();
      const message = body.message;
      if (!message || typeof message !== 'string') {
        return bad(c, "Message text is required");
      }
      // Simulate network latency for a more natural assistant feel
      await new Promise(resolve => setTimeout(resolve, 800));
      const normalized = message.toLowerCase().trim();
      // Check for status health keywords
      if (normalized.includes('how') || normalized.includes('health') || normalized.includes('status') || normalized.includes('check')) {
        const matching = MOCK_SERVICES.filter(s => 
          normalized.includes(s.name.toLowerCase()) || 
          normalized.includes(s.id.toLowerCase())
        );
        if (matching.length > 0) {
          const res = matching.map(s => 
            `${s.provider.toUpperCase()} ${s.name} (${s.id}) in ${s.region} is currently ${s.status.toUpperCase()}.${s.message ? ' Note: ' + s.message : ''}`
          ).join('\n\n');
          return ok(c, { message: res });
        }
      }
      // Keyword: Issues / Degraded
      if (normalized.includes('problem') || normalized.includes('issue') || normalized.includes('degraded') || normalized.includes('outage') || normalized.includes('down')) {
        const issues = MOCK_SERVICES.filter(s => s.status !== 'operational');
        if (issues.length === 0) {
          return ok(c, { message: "All cloud systems are operating within normal parameters. No active incidents detected." });
        }
        const issuesList = issues.map(s => `[${s.provider.toUpperCase()}] ${s.name} is ${s.status.toUpperCase()}`).join(', ');
        return ok(c, { message: `I have detected ${issues.length} active service issues: ${issuesList}. Check the Dashboard for detailed telemetry.` });
      }
      // Keyword: Region
      if (normalized.includes('ireland') || normalized.includes('west europe') || normalized.includes('eu-west-1') || normalized.includes('westeurope')) {
        const regionKey = normalized.includes('ireland') || normalized.includes('eu-west-1') ? 'eu-west-1' : 'westeurope';
        const regionServices = MOCK_SERVICES.filter(s => s.region === regionKey);
        const unhealthy = regionServices.filter(s => s.status !== 'operational');
        if (unhealthy.length > 0) {
          return ok(c, { message: `In ${regionKey}, there are currently ${unhealthy.length} services with alerts. Most notably: ${unhealthy[0].name}.` });
        }
        return ok(c, { message: `All services in ${regionKey} are currently operational.` });
      }
      // Fallback
      return ok(c, { 
        message: "I can help you monitor Azure (West Europe) and AWS (Ireland). Try asking: 'Is EC2 down?', 'Status of Azure SQL', or 'Show me all active issues'." 
      });
    } catch (e) {
      console.error('Chat API Error:', e);
      return bad(c, "Failed to process chat query");
    }
  });
}