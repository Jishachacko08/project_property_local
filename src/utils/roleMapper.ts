// src/utils/roleMapper.ts

export type UserRole = 'admin' | 'user';

export const mapDbRoleToLabel = (role: number): UserRole => {
  switch (role) {
    case 1:
      return 'admin';
    case 2:
      return 'user';
    default:
      return 'user'; // fallback
  }
};

export const mapLabelToDbRole = (role: UserRole): number => {
  return role === 'admin' ? 1 : 2;
};
