import {Role} from "./roles.js";

export interface User {
    name: string;
    role: Role;
}

export const Sasha: User = {name: "Sasha", role: "admin"};
export const Naz: User = {name: "Naz", role: "editor"};
export const Elise: User = {name: "Elise", role: "viewer"};
