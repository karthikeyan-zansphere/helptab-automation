import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';

export class OTPWorkflow {
  constructor(private readonly api: HelpTabApiClient) {}

  async verifyStartOtp(bookingId: string, otp: string): Promise<void> {
    const res = await this.api.verifyStartOtp(bookingId, otp);
    expect(res.ok()).toBeTruthy();
  }

  async verifyCompletionOtp(bookingId: string, otp: string): Promise<void> {
    const res = await this.api.verifyCompletionOtp(bookingId, otp);
    expect(res.ok()).toBeTruthy();
  }

  async verifyCollectionOtp(bookingId: string, otp: string): Promise<void> {
    const res = await this.api.verifyCollectionOtp(bookingId, otp);
    expect(res.ok()).toBeTruthy();
  }
}
