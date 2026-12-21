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
  bookingNumber?: string;
  status: string;
  pincode: string;
  serviceName?: string;
  customerName?: string;
  baseAmount: number;
  additionalAmount: number;
  totalAmount: number;
  technicianId: string | null;
  notes?: string;
}

export interface MockEntityRecord {
  id: string;
  [key: string]: unknown;
}

export interface HelpTabMockState {
  scenario: MockScenario;
  bookings: Map<string, MockBookingState>;
  technicians: Map<string, MockEntityRecord>;
  customers: Map<string, MockEntityRecord>;
  categories: Map<string, MockEntityRecord>;
  services: Map<string, MockEntityRecord>;
  serviceAreas: Map<string, MockEntityRecord>;
  coverageRequests: Map<string, MockEntityRecord>;
  payments: Map<string, MockEntityRecord>;
  coupons: Map<string, MockEntityRecord>;
  pricingRules: Map<string, MockEntityRecord>;
}

export const DEFAULT_MOCK_BOOKING: MockBookingState = {
  id: 'bkg-pilot-001',
  bookingNumber: 'FH-20261217-0001',
  status: 'CONFIRMED',
  pincode: PILOT_SCOPE.pincode,
  serviceName: PILOT_SCOPE.service,
  customerName: 'Pilot Customer',
  baseAmount: PILOT_SCOPE.basePrice,
  additionalAmount: 0,
  totalAmount: PILOT_SCOPE.basePrice,
  technicianId: 'tech-pilot-001',
};

export function createInitialMockState(scenario: MockScenario = 'SUCCESSFUL_BOOKING'): HelpTabMockState {
  return {
    scenario,
    bookings: new Map<string, MockBookingState>([
      [DEFAULT_MOCK_BOOKING.id, { ...DEFAULT_MOCK_BOOKING }],
      [
        'bkg-pilot-002',
        {
          id: 'bkg-pilot-002',
          bookingNumber: 'FH-20261217-0002',
          status: 'COMPLETED',
          pincode: PILOT_SCOPE.pincode,
          serviceName: 'Tap Repair',
          customerName: 'Secondary Customer',
          baseAmount: 299,
          additionalAmount: 0,
          totalAmount: 299,
          technicianId: 'tech-pilot-001',
        },
      ],
      [
        'bkg-pilot-003',
        {
          id: 'bkg-pilot-003',
          bookingNumber: 'FH-20261217-0003',
          status: 'CANCELLED',
          pincode: PILOT_SCOPE.pincode,
          serviceName: PILOT_SCOPE.service,
          customerName: 'Pilot Customer',
          baseAmount: PILOT_SCOPE.basePrice,
          additionalAmount: 0,
          totalAmount: PILOT_SCOPE.basePrice,
          technicianId: null,
        },
      ],
    ]),
    technicians: new Map<string, MockEntityRecord>([
      [
        'tech-pilot-001',
        {
          id: 'tech-pilot-001',
          name: 'Pilot Technician',
          phone: '+919876543210',
          verificationStatus: 'VERIFIED',
          status: 'VERIFIED',
          available: true,
          active: true,
          areas: [PILOT_SCOPE.area],
          specializations: ['Electrical'],
        },
      ],
      [
        'tech-pending-002',
        {
          id: 'tech-pending-002',
          name: 'Pending Technician',
          phone: '+919876543211',
          verificationStatus: 'PENDING',
          status: 'PENDING',
          available: false,
          active: true,
          areas: [PILOT_SCOPE.area],
          specializations: ['Plumbing'],
        },
      ],
      [
        'tech-suspended-003',
        {
          id: 'tech-suspended-003',
          name: 'Suspended Technician',
          phone: '+919876543212',
          verificationStatus: 'SUSPENDED',
          status: 'SUSPENDED',
          available: false,
          active: false,
          areas: [PILOT_SCOPE.area],
          specializations: ['Electrical'],
        },
      ],
    ]),
    customers: new Map<string, MockEntityRecord>([
      ['cust-pilot-001', { id: 'cust-pilot-001', name: 'Pilot Customer', phone: '+919111111111', email: 'customer@example.test', status: 'ACTIVE' }],
      ['cust-pilot-002', { id: 'cust-pilot-002', name: 'Secondary Customer', phone: '+919222222222', email: 'customer2@example.test', status: 'ACTIVE' }],
    ]),
    categories: new Map<string, MockEntityRecord>([
      ['cat-electrical', { id: 'cat-electrical', name: 'Electrical', slug: 'electrical', sortOrder: 1, active: true }],
      ['cat-plumbing', { id: 'cat-plumbing', name: 'Plumbing', slug: 'plumbing', sortOrder: 2, active: true }],
    ]),
    services: new Map<string, MockEntityRecord>([
      ['svc-fan-repair', { id: 'svc-fan-repair', name: PILOT_SCOPE.service, categoryId: 'cat-electrical', basePrice: PILOT_SCOPE.basePrice, duration: 60, active: true }],
      ['svc-tap-repair', { id: 'svc-tap-repair', name: 'Tap Repair', categoryId: 'cat-plumbing', basePrice: 299, duration: 45, active: true }],
    ]),
    serviceAreas: new Map<string, MockEntityRecord>([
      ['area-kolathur', { id: 'area-kolathur', name: PILOT_SCOPE.area, pincode: PILOT_SCOPE.pincode, city: 'Chennai', state: 'Tamil Nadu', active: true }],
      ['area-annanagar', { id: 'area-annanagar', name: 'Anna Nagar', pincode: '600040', city: 'Chennai', state: 'Tamil Nadu', active: false }],
    ]),
    coverageRequests: new Map<string, MockEntityRecord>([
      ['cov-001', { id: 'cov-001', pincode: '600001', areaName: 'Parrys', count: 5, status: 'OPEN' }],
    ]),
    payments: new Map<string, MockEntityRecord>([
      ['pay-001', { id: 'pay-001', bookingId: 'bkg-pilot-001', bookingNumber: 'FH-20261217-0001', amount: PILOT_SCOPE.basePrice, status: 'CAPTURED', method: 'UPI' }],
      ['pay-002', { id: 'pay-002', bookingId: 'bkg-pilot-003', bookingNumber: 'FH-20261217-0003', amount: PILOT_SCOPE.basePrice, status: 'REFUNDED', method: 'CARD' }],
    ]),
    coupons: new Map<string, MockEntityRecord>([
      ['coup-001', { id: 'coup-001', code: 'WELCOME20', discountType: 'PERCENTAGE', discountValue: 20, active: true }],
      ['coup-002', { id: 'coup-002', code: 'OLD10', discountType: 'FLAT', discountValue: 100, active: false }],
    ]),
    pricingRules: new Map<string, MockEntityRecord>([
      ['price-001', { id: 'price-001', name: 'Weekend Surge', multiplier: 1.2, active: true }],
      ['price-002', { id: 'price-002', name: 'Cancellation Fee', fee: 50, active: true }],
    ]),
  };
}
