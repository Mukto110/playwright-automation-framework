import { ADMIN_USER_BASE } from "../admin/admin-user.data";
import { fakerHelpers } from "./faker.config";
import { TestUser } from "../types/user.types";

export class UserFactory {
  static createAdminUser(): TestUser {
    return {
      ...ADMIN_USER_BASE,
      username: fakerHelpers.uniqueUsername("charlie_admin"),
      password: fakerHelpers.strongPassword(),
    };
  }

  static createEssUser(): TestUser {
    return {
      ...ADMIN_USER_BASE,
      userRole: "ESS",
      username: fakerHelpers.uniqueUsername("stephen_ess"),
      password: fakerHelpers.strongPassword(),
    };
  }
}