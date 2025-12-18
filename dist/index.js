import * as Users from "./users.js";
import { hasPermission } from "./permissions.js";
function permissionCheck() {
    const actions = ["read", "write", "delete"];
    const allUsers = Object.values(Users);
    for (const user of allUsers) {
        console.log(`\nPermissions for ${user.name} (${user.role}):`);
        for (const action of actions) {
            const allowed = hasPermission(user, action);
            console.log(`Is ${action} allowed? ${allowed ? "Successful!" : "Error!"}`);
        }
    }
}
permissionCheck();
//# sourceMappingURL=index.js.map