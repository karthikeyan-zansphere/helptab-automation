import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { AuthResponseSchema } from '../api/schemas/helptab-schemas.js';

export class AuthenticationWorkflow {
  constructor(private readonly api: HelpTabApiClient) {}

  async authenticateAdmin(username: string, password: string): Promise<string> {
    const res = await this.api.adminLogin(username, password);
    expect(res.ok()).toBeTruthy();
    const body = AuthResponseSchema.parse(await res.json());
    this.api.setAuthToken(body.accessToken);
    return body.accessToken;
  }

  async authenticateCustomerWithOtp(phone: string, otp: string): Promise<string> {
    const reqRes = await this.api.requestCustomerOtp(phone);
    expect(reqRes.ok()).toBeTruthy();
    const verifyRes = await this.api.verifyCustomerOtp(phone, otp);
    expect(verifyRes.ok()).toBeTruthy();
    const body = AuthResponseSchema.parse(await verifyRes.json());
    this.api.setAuthToken(body.accessToken);
    return body.accessToken;
  }

  async authenticateTechnicianWithOtp(phone: string, otp: string): Promise<string> {
    const reqRes = await this.api.requestTechnicianOtp(phone);
    expect(reqRes.ok()).toBeTruthy();
    const verifyRes = await this.api.verifyTechnicianOtp(phone, otp);
    expect(verifyRes.ok()).toBeTruthy();
    const body = AuthResponseSchema.parse(await verifyRes.json());
    this.api.setAuthToken(body.accessToken);
    return body.accessToken;
  }
}
