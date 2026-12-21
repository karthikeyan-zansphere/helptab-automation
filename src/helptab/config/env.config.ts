import dotenv from 'dotenv';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const envCandidates = [
  resolve(process.cwd(), '.env'),
  resolve(process.cwd(), '.env.test'),
];
for (const envPath of envCandidates) {
  if (existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}

export interface HelpTabEnvironmentConfig {
  env: string;
  useMock: boolean;
  adminUrl: string;
  apiUrl: string;
  adminUsername: string;
  adminPassword: string;
  appiumServerUrl: string;
  customerAppPackage: string;
  customerAppActivity: string;
  customerDeviceUdid: string;
  customerPhone: string;
  technicianAppPackage: string;
  technicianAppActivity: string;
  technicianDeviceUdid: string;
  technicianPhone: string;
  pilotPincode: string;
  pilotArea: string;
  pilotService: string;
}

export const helptabEnv: HelpTabEnvironmentConfig = {
  env: process.env.HELPTAB_ENV ?? 'local',
  useMock: process.env.HELPTAB_USE_MOCK === 'true',
  adminUrl: process.env.HELPTAB_ADMIN_URL ?? '',
  apiUrl: process.env.HELPTAB_API_URL ?? '',
  adminUsername: process.env.HELPTAB_ADMIN_USERNAME ?? '',
  adminPassword: process.env.HELPTAB_ADMIN_PASSWORD ?? '',
  appiumServerUrl: process.env.APPIUM_SERVER_URL ?? '',
  customerAppPackage: process.env.HELPTAB_CUSTOMER_APP_PACKAGE ?? '',
  customerAppActivity: process.env.HELPTAB_CUSTOMER_APP_ACTIVITY ?? '',
  customerDeviceUdid: process.env.HELPTAB_CUSTOMER_DEVICE_UDID ?? '',
  customerPhone: process.env.HELPTAB_CUSTOMER_PHONE ?? '',
  technicianAppPackage: process.env.HELPTAB_TECHNICIAN_APP_PACKAGE ?? '',
  technicianAppActivity: process.env.HELPTAB_TECHNICIAN_APP_ACTIVITY ?? '',
  technicianDeviceUdid: process.env.HELPTAB_TECHNICIAN_DEVICE_UDID ?? '',
  technicianPhone: process.env.HELPTAB_TECHNICIAN_PHONE ?? '',
  pilotPincode: process.env.HELPTAB_PILOT_PINCODE ?? '600099',
  pilotArea: process.env.HELPTAB_PILOT_AREA ?? 'Kolathur, Chennai',
  pilotService: process.env.HELPTAB_PILOT_SERVICE ?? 'Fan Repair',
};

export function requireEnvValue(value: string, name: string): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
