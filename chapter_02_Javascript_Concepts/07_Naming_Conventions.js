/**
 * JavaScript Naming Conventions - Comprehensive Guide
 * 
 * Naming conventions are rules and guidelines for naming variables, functions, 
 * classes, and constants. Following these conventions makes code readable, 
 * consistent, and maintainable.
 */

// ==========================================
// PART 1: STANDARD & RECOMMENDED CONVENTIONS
// ==========================================

// 1. camelCase (Variables, Functions, and Methods)
// Rule: Start with a lowercase letter. Capitalize the first letter of each subsequent word.
// Usage: Variables, ordinary functions, methods.
var totalItemCount = 15;
var userProfileName = "Surya";

function calculateGrandTotal(price, tax) {
    return price + tax;
}

// 2. PascalCase (Classes, Interfaces, and Constructors)
// Rule: Capitalize the first letter of every word, including the first word.
// Usage: Class names, constructor functions, or component names (e.g. React/Playwright Pages).
class UserAccount {
    constructor(username, role) {
        this.username = username;
        this.role = role;
    }
}
var adminUser = new UserAccount("surya_admin", "Admin");

// 3. UPPERCASE_SNAKE_CASE (Constants)
// Rule: All letters uppercase, words separated by underscores.
// Usage: Global constants, environment variables, config values that never change.
const MAX_LOGIN_ATTEMPTS = 5;
const API_BASE_URL = "https://api.example.com/v1";


// ==========================================
// PART 2: SYNTACTICALLY VALID BUT NON-STANDARD
// ==========================================

// 4. snake_case (Valid syntax, but discouraged in standard JS)
// Rule: All letters lowercase, words separated by underscores.
// Usage: Discouraged in JS/TS (more common in Python/SQL). Use camelCase instead.
var first_name = "Surya"; // Syntax-valid, but camelCase (firstName) is preferred in JS.


// ==========================================
// PART 3: INVALID NAMING CONVENTIONS (SYNTAX ERRORS)
// ==========================================

// 5. kebab-case (INVALID for variables/identifiers)
// Rule: Words separated by hyphens.
// Why it's invalid: JavaScript parses hyphens as subtraction operators (-).
// Invalid Example (uncommenting will cause ReferenceError or SyntaxError):
// var user-name = "Surya"; // JavaScript reads this as: (var user) minus (name) = "Surya"

// 6. Space-Separated (INVALID)
// Rule: Words separated by space.
// Why it's invalid: JavaScript expects operators or semicolons between identifiers.
// Invalid Example (uncommenting will cause SyntaxError):
// var user age = 25;

// 7. Number-Prefix (INVALID)
// Rule: Starting with a digit.
// Invalid Example (uncommenting will cause SyntaxError):
// var 3dObject = "Cube"; // Cannot start with a digit!

// 8. Unsupported Special Characters (INVALID)
// Rule: Using symbols other than '$' and '_'.
// Invalid Example (uncommenting will cause SyntaxError):
// var user#name = "Surya";
// var email@address = "test@example.com";


// ==========================================
// Execution / Output to Validate
// ==========================================
console.log("--- Javascript Naming Conventions Output ---");
console.log("\n[1] camelCase (Variables & Functions):");
console.log("    - totalItemCount:", totalItemCount);
console.log("    - userProfileName:", userProfileName);
console.log("    - Grand Total:", calculateGrandTotal(100, 18));

console.log("\n[2] PascalCase (Classes/Constructors):");
console.log("    - New user class instantiated:", adminUser.username, `(${adminUser.role})`);

console.log("\n[3] UPPERCASE_SNAKE_CASE (Constants):");
console.log("    - MAX_LOGIN_ATTEMPTS:", MAX_LOGIN_ATTEMPTS);
console.log("    - API_BASE_URL:", API_BASE_URL);

console.log("\n[4] snake_case (Valid but non-standard):");
console.log("    - first_name:", first_name);

console.log("\n[5] Invalid Conventions Summary:");
console.log("    - kebab-case (e.g. user-name) -> Invalid (parsed as subtraction operator)");
console.log("    - spaces (e.g. user name)     -> Invalid (parsed as multiple tokens)");
console.log("    - number prefixes (e.g. 3d)   -> Invalid (starting characters must be a letter, _, or $)");
console.log("    - special symbols (e.g. user#) -> Invalid (only _ and $ are allowed)");
