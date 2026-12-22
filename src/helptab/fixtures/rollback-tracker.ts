import type { APIRequestContext, Page } from '@playwright/test';
import { Logger } from '../../shared/utils/logger.js';
import { helptabEnv } from '../config/env.config.js';

const AUTO_ROLLBACK_RESOURCES = [
  '/admin/categories',
  '/admin/services',
  '/admin/service-areas',
  '/admin/pricing',
  '/admin/coupons',
] as const;

export interface RollbackEntry {
  label: string;
  run: () => Promise<void>;
}

/**
 * Tracks real backend resources created during a Staging/Live test run
 * and rolls them back in reverse (LIFO) order inside `finally`.
 */
export class RollbackTracker {
  private readonly logger = new Logger('RollbackTracker');
  private readonly entries: RollbackEntry[] = [];
  private adminToken: string | null = null;

  constructor(
    private readonly request: APIRequestContext,
    private readonly apiBaseUrl: string
  ) {}

  attachToPage(page: Page): void {
    page.on('response', async (res) => {
      if (res.request().method() !== 'POST' || !res.ok()) {
        return;
      }
      const pathname = new URL(res.url()).pathname;
      const resource = AUTO_ROLLBACK_RESOURCES.find((r) => pathname.endsWith(r));
      if (!resource) {
        return;
      }
      try {
        const body = (await res.json()) as Record<string, unknown>;
        const id = this.extractId(body);
        if (id) {
          this.trackDelete(`${resource}/${id}`);
        }
      } catch {
        // ignore non-json responses
      }
    });
  }

  private extractId(obj: unknown): string | undefined {
    if (!obj || typeof obj !== 'object') return undefined;
    const rec = obj as Record<string, unknown>;
    if (typeof rec.id === 'string' && rec.id.length > 0) return rec.id;
    if (rec.data && typeof rec.data === 'object') {
      const nested = this.extractId(rec.data);
      if (nested) return nested;
    }
    for (const val of Object.values(rec)) {
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        const found = (val as Record<string, unknown>).id;
        if (typeof found === 'string' && found.length > 0) return found;
      }
    }
    return undefined;
  }

  trackCustom(label: string, run: () => Promise<void>): void {
    this.entries.push({ label, run });
  }

  trackDelete(path: string, label = `DELETE ${path}`): void {
    this.trackCustom(label, async () => {
      const token = await this.getAdminToken();
      const url = `${this.apiBaseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
      const res = await this.request.delete(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok() && res.status() !== 404) {
        this.logger.warn(`${label} returned ${res.status()}`);
      }
    });
  }

  trackPatch(path: string, data: Record<string, unknown>, label = `PATCH ${path}`): void {
    this.trackCustom(label, async () => {
      const token = await this.getAdminToken();
      const url = `${this.apiBaseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
      const res = await this.request.patch(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        data,
      });
      if (!res.ok() && res.status() !== 404) {
        this.logger.warn(`${label} returned ${res.status()}`);
      }
    });
  }

  private async getAdminToken(): Promise<string | null> {
    if (this.adminToken) {
      return this.adminToken;
    }
    if (!helptabEnv.adminUsername || !helptabEnv.adminPassword) {
      return null;
    }
    const loginUrl = `${this.apiBaseUrl.replace(/\/$/, '')}/auth/admin/login`;
    const res = await this.request.post(loginUrl, {
      data: { email: helptabEnv.adminUsername, password: helptabEnv.adminPassword },
    });
    if (!res.ok()) {
      return null;
    }
    const body = (await res.json()) as { accessToken?: string; token?: string; data?: { accessToken?: string } };
    this.adminToken = body.accessToken ?? body.token ?? body.data?.accessToken ?? null;
    return this.adminToken;
  }

  async rollbackAll(): Promise<void> {
    if (helptabEnv.useMock || this.entries.length === 0) {
      this.entries.length = 0;
      return;
    }
    const pending = [...this.entries].reverse();
    this.entries.length = 0;
    for (const entry of pending) {
      try {
        await entry.run();
        this.logger.info(`Rolled back: ${entry.label}`);
      } catch (err) {
        this.logger.warn(`Failed rollback (${entry.label}): ${String(err)}`);
      }
    }
  }
}
