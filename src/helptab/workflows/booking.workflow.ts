import { expect } from '@playwright/test';
import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { BookingSchema, ServiceabilitySchema, type BookingDto } from '../api/schemas/helptab-schemas.js';
import type { HelpTabBookingInput } from '../test-data/helptab-test-data.js';

export class BookingWorkflow {
  constructor(private readonly api: HelpTabApiClient) {}

  async verifyServiceability(pincode: string): Promise<boolean> {
    const res = await this.api.checkPincodeServiceability(pincode);
    expect(res.ok()).toBeTruthy();
    const parsed = ServiceabilitySchema.parse(await res.json());
    return parsed.serviceable;
  }

  async createBooking(input: HelpTabBookingInput): Promise<BookingDto> {
    const res = await this.api.createBooking({ ...input });
    expect(res.status()).toBe(201);
    return BookingSchema.parse(await res.json());
  }

  async fetchBooking(bookingId: string): Promise<BookingDto> {
    const res = await this.api.getBooking(bookingId);
    expect(res.ok()).toBeTruthy();
    return BookingSchema.parse(await res.json());
  }
}
