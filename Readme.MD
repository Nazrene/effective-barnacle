**Project Name : TypeSafe Permissions** 

Using typescript to create a permissions program that assigns user roles enforced during compilation .

**Requirements**

Operating System: Linux , macOS, or Windows

Editor: VS Code (or any TypeScript-friendly editor)

Language: TypeScript (superset of JavaScript)

Node.js: v20+ recommended

npm installed

**Installation and set up**
1. CLONE THE REPOSITORY 
git clone <git@github.com:Nazrene/effective-barnacle.git>
cd effective-barnacle

2. INITIALIZE npm & INSTALL DEPENDENCIES
npm install

3. INSTALL TYPESCRIPT
npm install --save-dev typescript

4. INITIALIZE TYPESCRIPT PROJECT
npx tsc --init

5. Add "type": "module" to package.json to support ESM imports.

**Project Structure**
src/
 ├─ index.ts        # Main script to run the permission demo
 ├─ users.ts        # Example users
 ├─ roles.ts        # Roles and associated permissions
 └─ permissions.ts  # Permission check logic
dist/
 └─ ... compiled JS output

 **Running the code**
 
 1. COMPILE TYPESCRIPT:
 npx tsc

 2. RUN THE COMPILED CODE WITH NODE:
 node ./dist/index.js


**How It Works**

Users are defined with roles.

Roles have associated permissions (read, write, delete).

The hasPermission function checks whether a user can perform a specific action.

TypeScript ensures type safety — invalid roles or actions are caught at compile time, not runtime.

**Link to google docs with the prompts used to learn and generate typescript**
https://docs.google.com/document/d/1GlK8JXMVyNKARDFoSFPo54JqOOSXKy68BA-rvMOnCmI/edit?tab=t.0


