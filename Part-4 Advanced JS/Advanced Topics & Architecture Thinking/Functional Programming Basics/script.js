// Topic -> Functional Programming Basics

// Functional Programming -> 
// Ye ek programming style hai jisme hum apne code ko chhote, reusable aur predictable functions me tod dete hai.
// Focus hota hai "what to do" instead of "how to do".
// Matlab hum code ko function ke through likhte hai jo ek kaam kare aur same input pr same output de.

// Functional Programming ke main goals:
// -> Pure Functions likhna
// -> Avoid karna side effects
// -> Data ko mutate (change) na karna
// -> Functions ko as a value treat karna (means function ko variable me store kar sakte hai, argument ke tarah pass kar sakte hai, return kar sakte hai)


// Example -> Function ko variable me store karna
const greet = function(name) {
  return "Hello " + name;
};

console.log(greet("Sahil")); // Hello Sahil


// Example -> Function ko argument ke tarah pass karna (Higher Order Function)
function execute(fn, value) {
  return fn(value);
}

function double(x) {
  return x * 2;
}

console.log(execute(double, 5)); // 10

// yaha execute ek Higher Order Function hai kyunki wo ek function ko argument ke tarah le rha hai.


// Example -> Function se function return karna
function multiplier(factor) {
  return function(num) {
    return num * factor;
  };
}

const doubleIt = multiplier(2);
console.log(doubleIt(10)); // 20

// ye bhi functional programming ka part hai (function returning another function)


// Important Concepts ->
// 1️⃣ Immutability -> Data ko direct change na karo, naya data banao
// 2️⃣ Pure Functions -> Same input → same output, no side effects
// 3️⃣ Higher Order Functions -> Function jo function ko accept kare ya return kare
// 4️⃣ Function Composition -> Chhote functions ko combine karke bada logic banana

// Example of Immutability ->
const numbers = [1, 2, 3, 4];

// Wrong (Impure) way ->
// numbers.push(5); // ye original array change kar dega

// Right (Pure) way ->
const newNumbers = [...numbers, 5];
console.log(newNumbers); // [1, 2, 3, 4, 5]
console.log(numbers); // [1, 2, 3, 4] (original same rha)


// Function Composition Example ->
function add(a) { return a + 2; }
function multiply(b) { return b * 3; }

function compose(fn1, fn2, value) {
  return fn1(fn2(value));
}

console.log(compose(add, multiply, 5)); // (5*3) + 2 = 17

// yaha humne chhote chhote functions ko combine karke ek bada operation banaya => ye hi hota hai composition.


// Summary ->
// ✅ Functional Programming ek clean aur predictable coding style hai.
// ✅ Ye Pure Functions, Immutability aur Function Composition pe depend karti hai.
// ✅ Iska main fayda ye hai ki bugs kam hote hai, testing easy hoti hai aur code readable rehta hai.
