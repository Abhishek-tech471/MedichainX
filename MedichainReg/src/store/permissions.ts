import type { UserRole } from '../types';

export const rolePermissions: Record<UserRole, string[]> = {
  Administrator: ['*'],
  Doctor: ['/', '/patients', '/medical-records', '/consent', '/emergency-access', '/risk', '/analytics', '/settings'],
  Patient: ['/', '/medical-records', '/consent', '/emergency-access', '/settings'],
  Hospital: ['/', '/patients', '/medical-records', '/consent', '/emergency-access', '/risk', '/analytics', '/audit-logs', '/blockchain', '/settings'],
  Manufacturer: ['/', '/inventory', '/supply-chain', '/verification', '/cold-chain', '/recalls', '/analytics', '/settings'],
  Distributor: ['/', '/inventory', '/supply-chain', '/cold-chain', '/verification', '/settings'],
  Pharmacy: ['/', '/inventory', '/verification', '/recalls', '/cold-chain', '/settings'],
  Laboratory: ['/', '/patients', '/medical-records', '/consent', '/settings'],
  Regulator: ['/', '/verification', '/risk', '/cold-chain', '/recalls', '/analytics', '/audit-logs', '/blockchain', '/settings'],
};

export function canAccess(role: UserRole, path: string) {
  const allowed = rolePermissions[role] || [];
  return allowed.includes('*') || allowed.includes(path);
}
