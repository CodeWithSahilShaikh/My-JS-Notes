// Arrays in JavaScript are used to store multiple values in a single variable. They are a special type of object and can hold a collection of items, which can be of any type, including numbers, strings, and even other arrays. Dusri languages me hame arrays me same type ke elements rakhne padte hai.
// Example of creating an array
let fruits = ["Apple", "Banana", "Cherry"];

// methods
let arr = [1, 2, 3, 4, 5];

// push: Adds an element to the end
arr.push(6);

// pop: Removes the last element
arr.pop();

// shift: Removes the first element
arr.shift();

// unshift: Adds an element to the beginning
arr.unshift(0);

// splice: Adds/Removes elements from a specific index
arr.splice(2, 1);   // 2 means kaha se value htani hai and 1 means kitni value htani hai
arr.splice(1, 0, "44", "66");  // iss tarah hm add krte hai.

// slice: Actual array ko change nhi krta, ek shallow copy return karta hai
let newArr = arr.slice(1, 4);  // kaha se htana hai, kaha tak htana hai but end index ko include nahi karta.

// reverse: Actual array ko change karta hai, lekin ek naya array return karta hai
let reversedArr = arr.reverse();

// sort: array ko sahi order me laata hai, aur hmesha ek function accept krta hai.
let sortedArr = arr.sort(function(a, b) {
    return a - b;   // ascending order me arrange ho jayega array
    // return b - a;   // descending order me arrange ho jayega array
}); 

// map: map sirf tb use krna hai jb aapko ek naya array banana hai pichhle array ke data ke basis par.
// map dikhte hi saath man mein ek blank array bna liya kro.
// jab bhi aapko aisa koi case dikh jaaye jaha par ek array se naya array banega and wo naya array kuch values ko rakhega tab map lagega.
// return is compulsory wrna undefined milaga.
let mappedArr = arr.map(function(val) {
    return 12;
});


// filter: filter bhi ek naya array banata hai, lekin isme aapko condition deni hoti hai ki kaunse elements ko rakhna hai. ye ham true and false dekr krte hai
let filteredArr = arr.filter(function(val) {
    if (val > 2) {
        return true;
    }
    return false;
});


// reduce: reduce ek single value return karta hai array ke elements ko process karke. ye accumulator aur current value ko use karta hai.
// accumulator apni value yaad rkhta hai aur return ki gai value ko store krta hai. iski value ham set krte hai function ke andar. jaise isme hmne iski value 0 set ki hai. ham iska name bhi change kr sakte hai, accumulator ki jagh kuch aur bhi rk skte hai.
let reducedValue = arr.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);


// find: find ek element ko dhundta hai jo condition ko satisfy karta hai. ye pehla element return karta hai jo condition ko satisfy karta hai.
let foundElement = arr.find(function(val) {
    return val > 2;
});


// some: some ek boolean value return karta hai jo batata hai ki kya array me koi element condition ko satisfy karta hai ya nahi.
let isAnyElementGreaterThanTwo = arr.some(function(val) {
    return val > 2;
});


// every: every ek boolean value return karta hai jo batata hai ki kya array me har element condition ko satisfy karta hai ya nahi.
let areAllElementsGreaterThanTwo = arr.every(function(val) {
    return val > 2;
});


// Destructuring: Destructuring se hum array ya object ke elements ko alag alag variables me assign kar sakte hai.
let arr2 = [10, 20, 30, 40, 50, 60];
// let [x, y, z] = arr2;
// let [w, x, , z] = arr2;

// Spread Operator: iski help se ham ek array ke elements ko dusre array me copy kr skta hai
// hmne pehle padha tha ki hme reference milta hai aise but iski help se ham bilkul alag  array with same elements bana sakte hai, isse agr ham kisi ek me change krenge toh dusre me change nahi hoga.
let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let arr4 = [...arr3];  // isse arr3 ke elements arr4 me copy ho jayenge just like rest operator.