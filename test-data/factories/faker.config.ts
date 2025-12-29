import { faker } from "@faker-js/faker";


export const fakerHelpers = {
  uniqueUsername(prefix: string): string {
    return `${prefix}_${faker.number.int({ min: 1000, max: 9999 })}`;
  },

  strongPassword(): string {
    return faker.internet.password({
      length: 10,
      memorable: false,
      pattern: /[A-Za-z0-9!@#$%^&*]/,
    });
  },
};