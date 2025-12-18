import { rolePermissions } from "./roles";
export function hasPermission(user, permission) {
    const permissions = rolePermissions[user.role];
    return permissions.includes(permission);
}
//# sourceMappingURL=permissions.js.map