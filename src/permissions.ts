import { User } from "./users.js";
import { rolePermissions, Permission} from "./roles.js";

export function hasPermission(user: User, permission: Permission): boolean {
    const permissions = rolePermissions[user.role];
    return permissions.includes(permission) ;
}