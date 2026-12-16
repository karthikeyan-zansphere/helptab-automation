import type { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from '../../../shared/api/base-api-client.js';
import { HELPTAB_ENDPOINTS } from '../endpoints/helptab-endpoints.js';

export class HelpTabApiClient extends BaseApiClient {
  constructor(request: APIRequestContext, baseUrl: string, clientName = 'HelpTabApiClient') {
    super(request, baseUrl, clientName);
  }

  // 1. Authentication
  adminLogin(username: string, password: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.auth.adminLogin, { data: { username, password } });
  }

  requestCustomerOtp(phone: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.auth.customerRequestOtp, { data: { phone } });
  }

  verifyCustomerOtp(phone: string, otp: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.auth.customerVerifyOtp, { data: { phone, otp } });
  }

  requestTechnicianOtp(phone: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.auth.technicianRequestOtp, { data: { phone } });
  }

  verifyTechnicianOtp(phone: string, otp: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.auth.technicianVerifyOtp, { data: { phone, otp } });
  }

  // 2. Customer & Addresses
  getCustomerProfile(): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.customers.profile);
  }

  addAddress(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.customers.addresses, { data: payload });
  }

  // 3. Technician & Availability
  updateTechnicianAvailability(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.put(HELPTAB_ENDPOINTS.technicians.availability, { data: payload });
  }

  setTechnicianStatus(online: boolean): Promise<APIResponse> {
    return this.patch(HELPTAB_ENDPOINTS.technicians.status, { data: { online } });
  }

  approveTechnician(technicianId: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.technicians.approve(technicianId));
  }

  // 4. Service Areas, Categories, Services
  checkPincodeServiceability(pincode: string): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.serviceAreas.checkPincode, { params: { pincode } });
  }

  listCategories(): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.categories.base);
  }

  listServices(categoryId?: string): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.services.base, {
      params: categoryId ? { categoryId } : undefined,
    });
  }

  // 5. Bookings & OTP
  createBooking(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.bookings.base, { data: payload });
  }

  getBooking(bookingId: string): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.bookings.byId(bookingId));
  }

  verifyStartOtp(bookingId: string, otp: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.bookings.startOtp(bookingId), { data: { otp } });
  }

  verifyCompletionOtp(bookingId: string, otp: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.bookings.completionOtp(bookingId), { data: { otp } });
  }

  verifyCollectionOtp(bookingId: string, otp: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.bookings.collectionOtp(bookingId), { data: { otp } });
  }

  // 6. Assignments
  acceptAssignment(assignmentId: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.assignments.accept(assignmentId));
  }

  rejectAssignment(assignmentId: string, reason?: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.assignments.reject(assignmentId), { data: { reason } });
  }

  overrideAssignment(bookingId: string, technicianId: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.assignments.override(bookingId), { data: { technicianId } });
  }

  // 7. Payments & Additional Charges
  verifyPayment(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.payments.verify, { data: payload });
  }

  requestAdditionalCharge(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.additionalCharges.base, { data: payload });
  }

  approveAdditionalCharge(chargeId: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.additionalCharges.approve(chargeId));
  }

  rejectAdditionalCharge(chargeId: string): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.additionalCharges.reject(chargeId));
  }

  // 8. Notifications & Ratings
  listNotifications(): Promise<APIResponse> {
    return this.get(HELPTAB_ENDPOINTS.notifications.base);
  }

  submitRating(payload: Record<string, unknown>): Promise<APIResponse> {
    return this.post(HELPTAB_ENDPOINTS.ratings.base, { data: payload });
  }
}
