export const roles = ["admin", "doctor", "receptionist", "patient"] as const;
export type Role = (typeof roles)[number];
export type User = {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  phone?: string;
  specialization?: string;
  licenseNumber?: string;
};
