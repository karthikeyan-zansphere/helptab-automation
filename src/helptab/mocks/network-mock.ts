import type { Page, Route } from '@playwright/test';
import {
  createInitialMockState,
  DEFAULT_MOCK_BOOKING,
  type HelpTabMockState,
  type MockScenario,
} from './mock-data.js';
import { PILOT_SCOPE } from '../test-data/helptab-test-data.js';

export class HelpTabNetworkMock {
  private readonly state: HelpTabMockState;

  constructor(scenario: MockScenario = 'SUCCESSFUL_BOOKING') {
    this.state = createInitialMockState(scenario);
  }

  setScenario(scenario: MockScenario): void {
    this.state.scenario = scenario;
  }

  async attach(page: Page): Promise<void> {
    await page.route('**/api/v1/**', (route) => this.handleRoute(route));
  }

  private async handleRoute(route: Route): Promise<void> {
    const url = route.request().url();

    if (this.state.scenario === 'NETWORK_FAILURE') {
      await route.abort('failed');
      return;
    }

    if (url.includes('/auth/') && url.includes('/otp/verify')) {
      if (this.state.scenario === 'INVALID_OTP') {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'INVALID_OTP', message: 'Invalid OTP' }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ accessToken: 'mock-jwt-token', role: 'CUSTOMER' }),
      });
      return;
    }

    if (url.includes('/service-areas/check')) {
      const serviceable =
        this.state.scenario !== 'UNSUPPORTED_PINCODE' && url.includes(PILOT_SCOPE.pincode);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          pincode: serviceable ? PILOT_SCOPE.pincode : PILOT_SCOPE.unsupportedPincode,
          serviceable,
          areaName: serviceable ? PILOT_SCOPE.area : undefined,
        }),
      });
      return;
    }

    if (url.includes('/payments/verify') && this.state.scenario === 'PAYMENT_FAILURE') {
      await route.fulfill({
        status: 402,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'PAYMENT_FAILED', message: 'Payment authorization failed' }),
      });
      return;
    }

    if (url.includes('/bookings') && route.request().method() === 'POST') {
      if (
        this.state.scenario === 'NO_AVAILABLE_TECHNICIAN' ||
        this.state.scenario === 'ASSIGNMENT_FAILURE'
      ) {
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({
            ...DEFAULT_MOCK_BOOKING,
            status: 'ASSIGNMENT_PENDING',
            technicianId: null,
          }),
        });
        return;
      }
      this.state.bookings.set(DEFAULT_MOCK_BOOKING.id, { ...DEFAULT_MOCK_BOOKING });
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify(DEFAULT_MOCK_BOOKING),
      });
      return;
    }

    if (url.includes('/additional-charges/') && url.includes('/approve')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ status: 'APPROVED' }),
      });
      return;
    }

    if (url.includes('/additional-charges/') && url.includes('/reject')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ status: 'REJECTED' }),
      });
      return;
    }

    if (url.includes('/notifications') && this.state.scenario === 'NOTIFICATION_FAILURE') {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'NOTIFICATION_UNAVAILABLE' }),
      });
      return;
    }

    await route.continue();
  }
}
