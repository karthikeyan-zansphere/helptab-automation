import type { Page, Route } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import {
  createInitialMockState,
  DEFAULT_MOCK_BOOKING,
  type HelpTabMockState,
  type MockEntityRecord,
  type MockScenario,
} from './mock-data.js';
import { PILOT_SCOPE } from '../test-data/helptab-test-data.js';

export class HelpTabNetworkMock {
  private state: HelpTabMockState;
  private attachedPage?: Page;
  private readonly initialScenario: MockScenario;

  constructor(scenario: MockScenario = 'SUCCESSFUL_BOOKING') {
    this.initialScenario = scenario;
    this.state = createInitialMockState(scenario);
  }

  setScenario(scenario: MockScenario): void {
    this.state.scenario = scenario;
  }

  getState(): HelpTabMockState {
    return this.state;
  }

  /**
   * Resets all in-memory mock collections back to initial state so no test
   * data leaks across tests and no production backend records are mutated.
   */
  async rollback(): Promise<void> {
    this.state = createInitialMockState(this.initialScenario);
    if (this.attachedPage && !this.attachedPage.isClosed()) {
      await this.attachedPage.unrouteAll({ behavior: 'ignoreErrors' });
      this.attachedPage = undefined;
    }
  }

  async attach(page: Page): Promise<void> {
    this.attachedPage = page;
    await page.route('**/api/v1/**', (route) => this.handleRoute(route));
  }

  private parseBody(route: Route): Record<string, unknown> {
    try {
      const raw = route.request().postData();
      return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }

  private json(route: Route, status: number, body: unknown): Promise<void> {
    return route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  }

  private async handleCollectionCrud(
    route: Route,
    collection: Map<string, MockEntityRecord>,
    segment: string
  ): Promise<boolean> {
    const url = new URL(route.request().url());
    const method = route.request().method();
    const prefixes = [`/api/v1/admin/${segment}`, `/api/v1/${segment}`];
    const matchedPrefix = prefixes.find((prefix) => url.pathname.startsWith(prefix));

    if (!matchedPrefix) {
      return false;
    }

    const rest = url.pathname.slice(matchedPrefix.length).replace(/^\/+/, '');
    const id = rest ? rest.split('/')[0] : '';

    if (method === 'GET' && !id) {
      const items = Array.from(collection.values());
      await this.json(route, 200, { items, data: items, total: items.length });
      return true;
    }

    if (method === 'GET' && id) {
      const item = collection.get(id);
      await this.json(route, item ? 200 : 404, item ?? { error: 'NOT_FOUND' });
      return true;
    }

    if (method === 'POST' && !id) {
      const payload = this.parseBody(route);
      const newId = `${segment}-${randomUUID().slice(0, 8)}`;
      const record: MockEntityRecord = { id: newId, ...payload };
      collection.set(newId, record);
      await this.json(route, 201, record);
      return true;
    }

    if ((method === 'PUT' || method === 'PATCH') && id) {
      const existing = collection.get(id);
      if (!existing) {
        await this.json(route, 404, { error: 'NOT_FOUND' });
        return true;
      }
      const updated = { ...existing, ...this.parseBody(route), id };
      collection.set(id, updated);
      await this.json(route, 200, updated);
      return true;
    }

    if (method === 'DELETE' && id) {
      const deleted = collection.delete(id);
      await this.json(route, deleted ? 200 : 404, deleted ? { deleted: true, id } : { error: 'NOT_FOUND' });
      return true;
    }

    return false;
  }

  private async handleRoute(route: Route): Promise<void> {
    const url = route.request().url();
    const method = route.request().method();

    if (this.state.scenario === 'NETWORK_FAILURE') {
      await route.abort('failed');
      return;
    }

    if (url.includes('/auth/admin/login') && method === 'POST') {
      const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
      const payload = Buffer.from(
        JSON.stringify({ sub: 'admin-mock-001', email: 'admin@helptab.in', role: 'ADMIN', exp: 1999999999 })
      ).toString('base64url');
      const mockJwt = `${header}.${payload}.mock-signature`;
      await this.json(route, 200, {
        accessToken: mockJwt,
        token: mockJwt,
        role: 'ADMIN',
        user: { id: 'admin-mock-001', email: 'admin@helptab.in', name: 'Admin', role: 'ADMIN' },
      });
      return;
    }

    if (url.includes('/auth/') && url.includes('/otp/verify')) {
      if (this.state.scenario === 'INVALID_OTP') {
        await this.json(route, 401, { error: 'INVALID_OTP', message: 'Invalid OTP' });
        return;
      }
      await this.json(route, 200, { accessToken: 'mock-jwt-token', role: 'CUSTOMER' });
      return;
    }

    if (url.includes('/service-areas/check')) {
      const serviceable =
        this.state.scenario !== 'UNSUPPORTED_PINCODE' && url.includes(PILOT_SCOPE.pincode);
      await this.json(route, 200, {
        pincode: serviceable ? PILOT_SCOPE.pincode : PILOT_SCOPE.unsupportedPincode,
        serviceable,
        areaName: serviceable ? PILOT_SCOPE.area : undefined,
      });
      return;
    }

    if (url.includes('/payments/verify')) {
      if (this.state.scenario === 'PAYMENT_FAILURE') {
        await this.json(route, 402, { error: 'PAYMENT_FAILED', message: 'Payment authorization failed' });
        return;
      }
      await this.json(route, 200, { status: 'CAPTURED', verified: true });
      return;
    }

    if (url.includes('/bookings') && method === 'POST') {
      const payload = this.parseBody(route);
      if (
        this.state.scenario === 'NO_AVAILABLE_TECHNICIAN' ||
        this.state.scenario === 'ASSIGNMENT_FAILURE'
      ) {
        await this.json(route, 201, {
          ...DEFAULT_MOCK_BOOKING,
          status: 'ASSIGNMENT_PENDING',
          technicianId: null,
        });
        return;
      }
      const id = `bkg-${randomUUID().slice(0, 8)}`;
      const booking = { ...DEFAULT_MOCK_BOOKING, ...payload, id };
      this.state.bookings.set(id, booking);
      await this.json(route, 201, booking);
      return;
    }

    if (url.includes('/bookings/') && method === 'GET') {
      const bookingId = new URL(url).pathname.split('/').pop() ?? '';
      const booking = this.state.bookings.get(bookingId);
      if (booking) {
        await this.json(route, 200, booking);
        return;
      }
    }

    if (url.includes('/bookings') && method === 'GET') {
      await this.json(route, 200, {
        items: Array.from(this.state.bookings.values()),
        total: this.state.bookings.size,
      });
      return;
    }

    if (url.includes('/additional-charges/') && url.includes('/approve')) {
      await this.json(route, 200, { status: 'APPROVED' });
      return;
    }

    if (url.includes('/additional-charges/') && url.includes('/reject')) {
      await this.json(route, 200, { status: 'REJECTED' });
      return;
    }

    if (url.includes('/notifications') && this.state.scenario === 'NOTIFICATION_FAILURE') {
      await this.json(route, 503, { error: 'NOTIFICATION_UNAVAILABLE' });
      return;
    }

    // Stateful in-memory CRUD for Admin Web Panel resources (never mutates production)
    for (const [segment, collection] of [
      ['technicians', this.state.technicians],
      ['customers', this.state.customers],
      ['categories', this.state.categories],
      ['services', this.state.services],
      ['service-areas', this.state.serviceAreas],
      ['coverage-requests', this.state.coverageRequests],
      ['payments', this.state.payments],
      ['coupons', this.state.coupons],
      ['pricing-rules', this.state.pricingRules],
      ['pricing', this.state.pricingRules],
    ] as const) {
      if (await this.handleCollectionCrud(route, collection, segment)) {
        return;
      }
    }

    if ((url.includes('/dashboard') || url.includes('/reports') || url.includes('/analytics')) && method === 'GET') {
      await this.json(route, 200, {
        totalBookings: this.state.bookings.size,
        activeBookings: Array.from(this.state.bookings.values()).filter((b) => b.status === 'CONFIRMED').length,
        totalCustomers: this.state.customers.size,
        totalTechnicians: this.state.technicians.size,
        revenue: 1298,
        items: [],
      });
      return;
    }

    // Safety guard: block any unhandled mutating request when mock is attached
    if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
      await this.json(route, 200, { mocked: true, rolledBackOnTeardown: true });
      return;
    }

    await route.continue();
  }
}
