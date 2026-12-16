import { randomUUID } from 'node:crypto';

export function uniqueId(prefix = 'ht'): string {
  return `${prefix}-${randomUUID().slice(0, 8)}`;
}

export function uniqueSyntheticPhone(prefix = '90000'): string {
  const randomDigits = Math.floor(10000 + Math.random() * 90000).toString();
  return `${prefix}${randomDigits}`;
}

export function uniqueEmail(domain = 'example.test'): string {
  return `${uniqueId('user')}@${domain}`;
}

export function futureIsoDate(daysAhead = 1): string {
  const date = new Date(Date.now() + daysAhead * 86_400_000);
  return date.toISOString().split('T')[0];
}
