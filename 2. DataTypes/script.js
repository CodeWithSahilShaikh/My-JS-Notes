// dataTypes
// JavaScript has dynamic types, meaning variables can hold values of any type.

// data ka type
// Primitive Types:  Aise saari values jinko copy krne par hame ek real value mil jayegi.
// eg: Number, String, Boolean, Null, Undefined, Symbol, BigInt

let a =10;
let b=a;  // b ne a ki value copy kr li aur ab dono ki apni separate value hai, kisi bhi ek me koi bhi change hone pr dusre me koi change nhi hoga.


// null ka mtlb hai aapne jaan boojh kr koi value nhi di. eg: let c = null;
// undefined ka matlab hai ki aapne ek variable banaya aur usey value nahi di to jo by defaullt mili wo hai undefined.
// symbol -> unique immutable(jo change nahi hoti) value
let  obj = {
    uid: 1,
    name: "John",
    age: 30,
}

let u1=symbol("uid");
obj[u1] = "001";


// Reference Types: Aise values jinko copy krne par hame ek reference milta hai parent object ka.
// eg: Objects, Arrays, Functions

let obj1 = { name: "John" };
let obj2 = obj1;  // obj2 ne obj1 ka reference copy kiya
obj2.name = "Doe";  // ab dono me change hoga


// Topic - Dynamic Typing
// Dynamic typing ka matlab hai ki aap variable ki type ko runtime par change kar sakte hain.
let x = 10;  // x ab ek number hai
x = "Hello";  // ab x ek string hai

// Note : Dynamic typing is good as a beginner but it can lead to unexpected behavior in larger codebases. Isliye, production code me aapko static typing ka istemal karna chahiye.

// typeof quirks (e.g. typeof null=== 'object')

// Type coercion
// Type coercion ka matlab hai ki JavaScript automatically types ko convert kar deta hai jab zarurat hoti hai.
let y = "5";
let z = 10;
console.log(y + z);  // "510" (string concatenation)
console.log(y * z);  // 50 (string to number conversion)


// Topic - Truthy vs falsy values
// JavaScript me kuch values aisi hoti hain jo condition me use hone par true ya false me convert ho jati hain.
// Falsy values: false, 0, "", null, undefined, NaN, document.all
// Truthy values: sab kuch jo falsy nahi hai