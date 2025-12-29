export type UserRole = "Admin" | "ESS";
export type UserStatus = "Enabled" | "Disabled";

export type AdminUserData = {
  employeeName: string;
  userRole: UserRole;
  status: UserStatus;
  password: string;
};

export type TestUser = AdminUserData & {
  username: string;
};