import { Hono } from "hono";
import type { Env } from './core-utils';
import { ok } from './core-utils';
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
    if (provider) {
      filtered = filtered.filter(s => s.provider === provider);
    }
    if (category) {
      filtered = filtered.filter(s => s.category === category);
    }
    if (search) {
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(search) || 
        s.id.toLowerCase().includes(search)
      );
    }
    return ok(c, filtered);
  });
}