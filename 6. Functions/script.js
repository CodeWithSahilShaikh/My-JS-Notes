// what  why  how
// what is functions


// USECASES
// agr code likh diya toh wo turant chl jata hai, isi problem ko solve krne k liye function ka use hota hai
// jab tak ham function ko call nahi karte tab tak wo code nahi chalta

//WAYS TO WRITE FUNCTIONS
// 1. ek variable me function ko store karna  (also known as Function Expression)
// Note: isme function ko call karne ke liye variable ka naam likhna padta hai, aur function ke aage name nhi likhana.
const myFunction = function() {
    console.log("Hello, World!");
}
myFunction();

// 2. Function Declaration
function anotherFunction() {
    console.log("Hello from another function!");
}
anotherFunction(); 

// 3. Arrow Function
const arrowFunction = () => {
    console.log("Hello from an arrow function!");
}
arrowFunction();

// Default parameter
// Default parameters allow you to initialize named parameters with default values if no value or undefined is passed.
// This is useful for functions that can be called with fewer arguments than the number of parameters.
const defaultParamFunction = (name = "Guest") => {
    console.log(`Hello, ${name}!`);
}
defaultParamFunction("Alice");
defaultParamFunction();


// Rest parameters allow you to represent an indefinite number of arguments as an array.
// Jab arguments kai sare ho to hame utne hi parameter banane padenge, issey bachne ke liye, ham rest ka use karte hai ... agar  ... function ke parameter space mein laga to wo rest operator hai and agar wo arrays and objects mein lage to wo spread operator hai.
const restParamFunction = (...args) => {
    console.log("Rest parameters:", args);
}
restParamFunction(1, 2, 3);


// Return: It means the function will output a value back to the caller. (jaha se aaye ho wahi daal denge)
// return hamesha function ke andr se hi hoga

function abcd(v) {
    return 12 + v;  
}
let result = abcd(5);
console.log(result);


// first class function (Its a concept in JavaScript) -> functions ko values ki tarah treat kiya ja sakta hai

function abcd(val) {
    (val);
}

abcd (function() {
    console.log("This is a first class function!");
});


// Higher Order Functions (Its a concept in JavaScript) , wo function hota hai jo ki return kare function ya fir accept kare ek function apne parameter mein.

function abcd() {
    return function() {
        console.log("This is a higher order function!");
    }
}

abcd()(); // Calling the returned function 

// Pure vs Impure Functions
// Pure functions are those which always produce the same output for the same input and have no side effects.
// Impure functions can produce different outputs for the same inputs and may cause side effects.

let a=12;
function abcd() {                         // This is a pure function, isse bahar ki koi value nhi bdl rhi hai
    console.log("hehehe");
}


function hui() {                  // This is an impure function, isse bahar ki value bdl rhi hai, I mean a ki value.
    a++
}


// Closures -> ek function jo return kare ek aur function aur return hone waala function humesha use krega parent function ka koi variable.

function abcd() {
    let a=12;
    return function() {
        console.log("a");
    }
}


// Lexical Scoping : ek function ko uske parent scope ke variables tak access hota hai, chahe wo function kisi aur scope mein kyun na ho.

function abcd() {
    let a = 12; // This variable is in the parent scope
    function defg() {
        let b= 12;
        function ghi() {
            let c= 12;  
        }   
    }
}


// IIFE (Immediately Invoked Function Expression)
(function() {
    let a = 12;
    console.log(a);
})();



//Hoisting
// Hoisting is JavaScript's default behavior of moving declarations to the top.

// Note: Function Expression me hm hoisting nahi kar skte error aayega.
// Function statement me ham iska use kar sakte hai.  