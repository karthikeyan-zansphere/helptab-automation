import type { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { OTPWorkflow } from './otp.workflow.js';
import { PaymentWorkflow } from './payment.workflow.js';

export class CollectionWorkflow {
  private readonly otpWorkflow: OTPWorkflow;
  private readonly paymentWorkflow: PaymentWorkflow;

  constructor(api: HelpTabApiClient) {
    this.otpWorkflow = new OTPWorkflow(api);
    this.paymentWorkflow = new PaymentWorkflow(api);
  }

  async completeCashCollection(bookingId: string, collectionOtp: string): Promise<void> {
    await this.otpWorkflow.verifyCollectionOtp(bookingId, collectionOtp);
  }

  async completeOnlineCollection(bookingId: string, transactionRef: string, amount: number): Promise<void> {
    await this.paymentWorkflow.verifyOnlinePayment(bookingId, transactionRef, amount);
  }
}
