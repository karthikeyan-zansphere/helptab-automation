import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { AdditionalChargeSchema, type AdditionalChargeDto } from '../api/schemas/helptab-schemas.js';

export class AdditionalChargeWorkflow {
  constructor(
    private readonly technicianApi: HelpTabApiClient,
    private readonly customerApi: HelpTabApiClient
  ) {}

  async requestCharge(bookingId: string, description: string, amount: number): Promise<AdditionalChargeDto> {
    const res = await this.technicianApi.requestAdditionalCharge({
      bookingId,
      description,
      amount,
    });
    expect(res.status()).toBe(201);
    return AdditionalChargeSchema.parse(await res.json());
  }

  async approveCharge(chargeId: string): Promise<void> {
    const res = await this.customerApi.approveAdditionalCharge(chargeId);
    expect(res.ok()).toBeTruthy();
  }

  async rejectCharge(chargeId: string): Promise<void> {
    const res = await this.customerApi.rejectAdditionalCharge(chargeId);
    expect(res.ok()).toBeTruthy();
  }
}
