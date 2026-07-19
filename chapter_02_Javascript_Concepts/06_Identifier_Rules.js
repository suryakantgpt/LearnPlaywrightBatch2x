/**
 * JavaScript Identifier Rules - Comprehensive Guide
 * 
 * An identifier is a sequence of characters in the code that identifies a variable, function, property, class, or object.
 */

// ==========================================
// RULE 1: Permitted Characters
// ==========================================
// Identifiers can contain:
// - Letters (A-Z, a-z)
// - Digits (0-9)
// - Underscores (_)
// - Dollar signs ($)

var userName = "John"; // Letters
var age25 = 25;       // Letters and digits
var _privateVar = 12; // Start with underscore
var $price = 19.99;   // Start with dollar sign


// ==========================================
// RULE 2: Starting Characters
// ==========================================
// An identifier MUST begin with a letter, an underscore (_), or a dollar sign ($).
// It CANNOT start with a digit.

// Valid:
var firstPlace = "Gold";
var _secondPlace = "Silver";
var $thirdPlace = "Bronze";

// Invalid (Uncommenting these will cause SyntaxError):
// var 1stPlace = "Gold"; // ERROR: Identifier directly follows number


// ==========================================
// RULE 3: Case Sensitivity
// ==========================================
// JavaScript identifiers are case-sensitive. "name" and "Name" are completely different variables.

var name = "Surya";
var Name = "Kiran";

console.log("name:", name); // Outputs: Surya
console.log("Name:", Name); // Outputs: Kiran


// ==========================================
// RULE 4: No Spaces or Special Characters
// ==========================================
// Identifiers cannot contain spaces, hyphens (-), or other special characters (like @, #, !, etc.)

// Valid examples:
var surya$gupta = "hi";
var surya_gupta = "hello";
var suryaGupta = "learning"; // camelCase (Recommended)

// Invalid (Uncommenting these will cause SyntaxError):
// var suryakant gupta = "hello"; // ERROR: Space not allowed
// var surya-gupta = "hi";        // ERROR: Hyphen/minus sign not allowed
// var surya@gupta = "learning";  // ERROR: Special character '@' not allowed


// ==========================================
// RULE 5: Reserved Keywords Cannot Be Used
// ==========================================
// JavaScript keywords (like let, const, class, return, function, if, etc.) cannot be used as identifiers.

// Valid:
var myClass = "Math";
var constValue = 100; // 'constValue' is valid, but 'const' alone is not

// Invalid (Uncommenting these will cause SyntaxError):
// var class = "Math"; // ERROR: 'class' is a reserved keyword
// var const = 100;    // ERROR: 'const' is a reserved keyword
// var let = 5;        // ERROR: 'let' is a reserved keyword


// ==========================================
// Summary of Valid vs Invalid Identifiers
// ==========================================
console.log("\n--- Identifier Verification ---");
console.log("userName (Valid):", userName);
console.log("age25 (Valid):", age25);
console.log("_privateVar (Valid):", _privateVar);
console.log("$price (Valid):", $price);
console.log("surya$gupta (Valid):", surya$gupta);
console.log("suryaGupta (Valid):", suryaGupta);

var $rag = "GrowthMindset"
