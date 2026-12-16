import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';

export class PaymentWorkflow {
  constructor(private readonly api: HelpTabApiClient) {}

  async verifyOnlinePayment(bookingId: string, transactionRef: string, amount: number): Promise<void> {
    const res = await this.api.verifyPayment({ bookingId, transactionRef, amount });
    expect(res.ok()).toBeTruthy();
  }
}
