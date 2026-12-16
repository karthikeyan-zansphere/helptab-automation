import { PILOT_SCOPE } from '../test-data/helptab-test-data.js';

export type MockScenario =
  | 'SUCCESSFUL_LOGIN'
  | 'INVALID_OTP'
  | 'UNSUPPORTED_PINCODE'
  | 'NO_AVAILABLE_TECHNICIAN'
  | 'SUCCESSFUL_BOOKING'
  | 'PAYMENT_FAILURE'
  | 'TECHNICIAN_REJECTION'
  | 'ASSIGNMENT_FAILURE'
  | 'NETWORK_FAILURE'
  | 'ADDITIONAL_CHARGE_APPROVAL'
  | 'ADDITIONAL_CHARGE_REJECTION'
  | 'COMPLETION_FAILURE'
  | 'NOTIFICATION_FAILURE';

export interface MockBookingState {
  id: string;
  status: string;
  pincode: string;
  baseAmount: number;
  additionalAmount: number;
  totalAmount: number;
  technicianId: string | null;
}

export interface HelpTabMockState {
  scenario: MockScenario;
  bookings: Map<string, MockBookingState>;
}

export function createInitialMockState(scenario: MockScenario = 'SUCCESSFUL_BOOKING'): HelpTabMockState {
  return {
    scenario,
    bookings: new Map<string, MockBookingState>(),
  };
}

export const DEFAULT_MOCK_BOOKING: MockBookingState = {
  id: 'bkg-pilot-001',
  status: 'CREATED',
  pincode: PILOT_SCOPE.pincode,
  baseAmount: PILOT_SCOPE.basePrice,
  additionalAmount: 0,
  totalAmount: PILOT_SCOPE.basePrice,
  technicianId: 'tech-pilot-001',
};
