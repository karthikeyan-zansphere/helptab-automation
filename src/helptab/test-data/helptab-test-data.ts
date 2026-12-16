import { futureIsoDate, uniqueId, uniqueSyntheticPhone } from '../../shared/utils/data-generator.js';
import { helptabEnv } from '../config/env.config.js';

export interface HelpTabCustomerData {
  id: string;
  name: string;
  phone: string;
  address: {
    line1: string;
    area: string;
    city: string;
    pincode: string;
  };
}

export interface HelpTabTechnicianData {
  id: string;
  name: string;
  phone: string;
  skills: string[];
  serviceablePincodes: string[];
}

export interface HelpTabServiceData {
  category: string;
  subcategory: string;
  serviceName: string;
  basePrice: number;
}

export interface HelpTabBookingInput {
  pincode: string;
  serviceName: string;
  scheduledDate: string;
  timeSlot: string;
  paymentMethod: 'ONLINE' | 'CASH';
}

export const PILOT_SCOPE = {
  area: helptabEnv.pilotArea,
  pincode: helptabEnv.pilotPincode,
  unsupportedPincode: '600001',
  category: 'Home Appliances',
  subcategory: 'Fans & Cooling',
  service: helptabEnv.pilotService,
  basePrice: 299,
} as const;

export function createTestCustomer(): HelpTabCustomerData {
  return {
    id: uniqueId('cust'),
    name: `Test Customer ${uniqueId('c')}`,
    phone: helptabEnv.customerPhone || uniqueSyntheticPhone('98000'),
    address: {
      line1: `12 Pilot Street, ${PILOT_SCOPE.area}`,
      area: PILOT_SCOPE.area,
      city: 'Chennai',
      pincode: PILOT_SCOPE.pincode,
    },
  };
}

export function createTestTechnician(): HelpTabTechnicianData {
  return {
    id: uniqueId('tech'),
    name: `Test Technician ${uniqueId('t')}`,
    phone: helptabEnv.technicianPhone || uniqueSyntheticPhone('97000'),
    skills: [PILOT_SCOPE.service],
    serviceablePincodes: [PILOT_SCOPE.pincode],
  };
}

export function createPilotBookingInput(
  overrides: Partial<HelpTabBookingInput> = {}
): HelpTabBookingInput {
  return {
    pincode: PILOT_SCOPE.pincode,
    serviceName: PILOT_SCOPE.service,
    scheduledDate: futureIsoDate(1),
    timeSlot: '10:00 AM - 12:00 PM',
    paymentMethod: 'ONLINE',
    ...overrides,
  };
}
