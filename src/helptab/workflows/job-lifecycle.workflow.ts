import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import type { BookingDto } from '../api/schemas/helptab-schemas.js';
import { BookingWorkflow } from './booking.workflow.js';
import { OTPWorkflow } from './otp.workflow.js';

export class JobLifecycleWorkflow {
  private readonly bookingWorkflow: BookingWorkflow;
  private readonly otpWorkflow: OTPWorkflow;

  constructor(
    private readonly customerApi: HelpTabApiClient,
    private readonly technicianApi: HelpTabApiClient
  ) {
    this.bookingWorkflow = new BookingWorkflow(this.customerApi);
    this.otpWorkflow = new OTPWorkflow(this.technicianApi);
  }

  async startJob(bookingId: string, startOtp: string): Promise<BookingDto> {
    await this.otpWorkflow.verifyStartOtp(bookingId, startOtp);
    const updated = await this.bookingWorkflow.fetchBooking(bookingId);
    expect(updated.status).toBeTruthy();
    return updated;
  }

  async completeJob(bookingId: string, completionOtp: string): Promise<BookingDto> {
    await this.otpWorkflow.verifyCompletionOtp(bookingId, completionOtp);
    return this.bookingWorkflow.fetchBooking(bookingId);
  }
}
