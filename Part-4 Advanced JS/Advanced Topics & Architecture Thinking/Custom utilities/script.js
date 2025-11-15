// Map -> Ek array ke top pe chalta hai and us array ke sabhi members us map function ke andr aate hai and map function ek naya array return krta hai and us naye array mein jo bhi map ne return kiya hoga wahi placed hota hai.


// Topic -> Custom Utilities

// Custom Utilities -> 
// Ye wo chhoti-chhoti helper functions hote hai jo hum khud likhte hai taaki baar baar same kaam na karna pade.
// Basically ye reusable code blocks hote hai jo project me kahi bhi use ho sakte hai.


// How to create Khud ka map function (Let's learn):
const arr = [1, 2, 3, 4, 5];

function myMap(arr, callbackFn) {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const mapFn = callbackFn(arr[i]);
    newArr.push(mapFn);
  }
  return newArr;
}


// Example -> 1️⃣ Capitalize function (string ke first letter ko uppercase karne ke liye)
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(capitalize("sahil")); // Sahil
console.log(capitalize("hello")); // Hello

// Ye ek simple utility hai jo string formatting me kaam aata hai.


// Example -> 2️⃣ Random Number Generator (custom utility)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomNumber(1, 10)); // 1 to 10 ke beech random number dega


// Example -> 3️⃣ Truncate text (agar text bohot lamba ho to short karne ke liye)
function truncateText(str, limit) {
  return str.length > limit ? str.slice(0, limit) + "..." : str;
}

console.log(truncateText("Hello this is a long message", 10)); // Hello this ...


// Example -> 4️⃣ Format Date (custom readable date utility)
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

console.log(formatDate("2025-11-04")); // 4 Nov 2025


// Example -> 5️⃣ Clone Object (deep copy utility)
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const user = { name: "Sahil", address: { city: "Delhi" } };
const userCopy = deepClone(user);

user.address.city = "Mumbai";

console.log(user);     // { name: 'Sahil', address: { city: 'Mumbai' } }
console.log(userCopy); // { name: 'Sahil', address: { city: 'Delhi' } }

// yaha humne deep copy banayi jisse original object change hone par copy pr koi effect nahi pada.


// Example -> 6️⃣ Is Empty check
function isEmpty(value) {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim().length === 0) ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === "object" && Object.keys(value).length === 0)
  );
}

console.log(isEmpty(""));          // true
console.log(isEmpty([]));          // true
console.log(isEmpty({}));          // true
console.log(isEmpty("Sahil"));     // false


// Example -> 7️⃣ Debounce Utility (custom utility for performance)
function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => func(...args), delay);
  };
}

window.addEventListener('resize', debounce(() => {
  console.log("Window resized (debounced)");
}, 500));


// Why Custom Utilities?
// ✅ Reusable -> same code baar baar likhne ki need nahi.
// ✅ Maintainable -> ek jagah change karoge to sab jagah update ho jayega.
// ✅ Clean code -> readability badh jati hai.
// ✅ Faster development -> ready-made helper functions mil jate hai.


// Summary ->
// Custom Utilities = Helper functions jo repetitive kaam ko simple banate hai.
// Har developer apne project ke hisab se apni utility library banata hai
// jaise stringUtils.js, dateUtils.js, numberUtils.js, etc.