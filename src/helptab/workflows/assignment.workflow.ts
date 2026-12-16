import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';

export class AssignmentWorkflow {
  constructor(private readonly api: HelpTabApiClient) {}

  async acceptJob(assignmentId: string): Promise<void> {
    const res = await this.api.acceptAssignment(assignmentId);
    expect(res.ok()).toBeTruthy();
  }

  async rejectJob(assignmentId: string, reason: string): Promise<void> {
    const res = await this.api.rejectAssignment(assignmentId, reason);
    expect(res.ok()).toBeTruthy();
  }

  async adminOverride(bookingId: string, technicianId: string): Promise<void> {
    const res = await this.api.overrideAssignment(bookingId, technicianId);
    expect(res.ok()).toBeTruthy();
  }
}
