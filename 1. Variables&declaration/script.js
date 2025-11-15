// var let const
// declaration and initialization

var a;  // declare krna
var a=12; // declare and initialize krna

// Note: The same as with let
let b;  // declare krna
let g=15; // declare and initialize krna  (first time value dena known as initialization)

// problems with var:
// window mein add hota hai
// function scoped hota hai
// var ko re-declare kr sakte hain same name se and error nahi aata


// Topic- Scope (Global, block, functional)

// Global Scope: 
// Variables declared outside of any function or block are in the global scope.
// They can be accessed from anywhere in the code.

// Block Scope: 
// Variables declared inside a block (e.g., inside curly braces {}) are in the block scope.
// They can only be accessed from within that block.  eg: let

// Functional Scope: 
// Variables declared inside a function are in the functional scope.
// They can only be accessed from within that function. ex: var


 // Topic - Reassignment & Redeclaration
// Reassignment: Changing the value of a variable.
// eg: 
var a = 5;
 a = 10;

 let d= 15;
 d=55;
// Redeclaration: Declaring a variable again with the same name.
// eg:
 var a = 5;
 var a = 10;

//  Note: var can be redeclared without any error. but let and const cannot be redeclared.

// Topic - Temporal Dead Zone (TDZ)

// The Temporal Dead Zone (TDZ) is a behavior in JavaScript where variables are not accessible before they are declared.
example:
console.log(a); // ReferenceError: Cannot access 'a' before initialization
let a = 5;
// This applies to variables declared with let and const. (var me TDZ nahi hota)


// Topic - Hoisting impact per type
// Hoisting -> ek variable ko jb js me bnate hai to wo variable do hisso me toot jata hhai and uska declare part upar chla jata hai and uska initialization part neeche reh jata hai
// Hoisting teeno me hoti hai:
// i) var -> hoist -> undefined
// ii) let -> hoist -> ReferenceError
// iii) const -> hoist -> ReferenceError
// example:
var a=12;

var a= undefined;

a=12;