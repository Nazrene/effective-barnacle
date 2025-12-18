export type Role = "admin" | "editor" | "viewer";

export type Permission = "read" | "write" | "delete";

export const rolePermissions: Record<Role, Permission[]> = {
    admin: ["read", "write", "delete"],
    editor: ["read", "write"],
    viewer: ["read"]
};