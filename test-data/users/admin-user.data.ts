export type AdminUserData = {
  employeeName: string;
  username: string;
  userRole: "Admin" | "ESS";
  status: "Enabled" | "Disabled";
  password: string;
};

export const ADMIN_USERS = {
  validAdminUser: {
    employeeName: "a",
    username: "charliebhai4",
    userRole: "Admin",
    status: "Enabled",
    password: "1234567a",
  },

  validESSUser: {
    employeeName: "b",
    username: "essuser01",
    userRole: "ESS",
    status: "Enabled",
    password: "1234567a",
  },
} as const satisfies Record<string, AdminUserData>;