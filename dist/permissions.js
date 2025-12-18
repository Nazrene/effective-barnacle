import { rolePermissions } from "./roles.js";
export function hasPermission(user, permission) {
    const permissions = rolePermissions[user.role];
    return permissions.includes(permission);
}
//# sourceMappingURL=permissions.js.map