// Topic -> Pure and Impure Functions

// Pure Function -> 
// Aise function jo hamesha same input pr same output de aur koi external state ya variable ko modify na kare.
// Means ye function apne scope ke andar hi kaam kare, bahar ki cheezon ko affect na kare aur output predictable ho.

// Example ->

function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5 (same output every time)

// yaha add function pure hai kyunki same input dene pr hamesha same output milega aur ye kisi global variable ko touch nhi kar rha.


// Impure Function ->
// Aise function jo har baar same input pr bhi different output de sakta hai ya fir koi external state ko modify kare.
// Ye unpredictable hote hai aur inke andar side effects hote hai (like console.log, API call, DOM change, ya global variable modify).

// Example 1 -> (External variable modify kar rha hai)
let count = 0;

function increment() {
  count++;
  return count;
}

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3

// yaha same input pr different output aa rha hai aur ye global variable 'count' ko change kar rha hai => IMPURE FUNCTION.


// Example 2 -> (Random ya Date ka use karna)
function getRandom() {
  return Math.random();
}

console.log(getRandom()); // har bar alag output

// ye bhi impure hai kyunki output unpredictable hai.


// Summary ->
// Pure Function  => same input → same output, no side effects
// Impure Function => same input → unpredictable output, side effects

// Side effects ka matlab hota hai jab function koi kaam apne scope ke bahar kare 
// (jaise DOM modify, console me print karna, API call, ya global variable ko change karna).


// Quick Tip ->
// Pure functions code ko test karna, debug karna aur maintain karna easy banate hai.
// Impure functions real world me zaroori hote hai (jaise UI update karna ya data fetch karna),
// but hme unhe control me rakhna chahiye aur predictable tarike se likhna chahiye.
