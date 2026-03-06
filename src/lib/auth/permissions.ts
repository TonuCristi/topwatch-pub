import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  dashboard: ["read"],
  products: ["create", "update", "delete"],
  orders: ["create", "read", "update"],
  reviews: ["create", "read", "update", "delete"],
  users: ["update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  dashboard: ["read"],
  products: ["create", "update", "delete"],
  orders: ["create", "read", "update"],
  reviews: ["create", "read", "update", "delete"],
  users: ["update", "delete"],
  ...adminAc.statements,
});

export const editor = ac.newRole({
  products: ["create", "update", "delete"],
  reviews: ["create", "read", "update", "delete"],
});
