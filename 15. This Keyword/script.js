// this keyword special keyword hai, kyuki jaise ki baaki sare keyword ki value ya unka nature same rehta hai this ki value ya nature badal jata hai iss baat se ki aap usey kahaa use kar rhe ho.

// global scope
// window hai pradhan mantri - supreme
console.log(this); // window object



// Function ke andr
function test() {
    console.log(this);
}
test(); // window object



// Method ke andr 
// ek aisa function jo kisi object ke andr ho use ham method kehte hai.
let obj = {
    a: 10,
    b: 20,
    sum: function () {
        console.log(this);
    }
}
obj.sum(); // obj


// event handler
document.querySelector("button").addEventListener("click", function () {
    console.log(this);
});
// isme this wahi element hoga jispe event hua hai, yani button.

// Note: Don't use this with arrow function, otherwise this will loose (means this will become window) its value.
// example: (❌ wrong way)
document.querySelector("button").addEventListener("click", () => {
    console.log(this);
});

// Method (func in a obj) ke andr agr hm function bna rhe toh hme arrow function ka use krna hai, normal function will loose the value of this. (means ye upr wale example ka ulta hai)
// example:
let obj2 = {
    a: 10,
    b: 20,
    sum: () => {
        console.log(this);
    }
}
obj2.sum(); // window object  (because Arrow function hmesa apni value parents se leta hai)


// Conclude: (this ki value)
// global scope - window
// function ke andar - window
// method with es5 function - object
// method with es6 arrow function - window
// event handler - element
// es5 function inside es5 method - window
// arrow function inside es5 method - object
// class - blank object



// call apply bind : All these 3 are same but the only difference in all three is that :
// call and apply are used to call a function with a specific this value
// bind is used to create a new function with a specific this value

// function ko call karte waqt aap set kr skte ho ki this ki value kya hogi.

let obj1 = {
    name: "Harsh",
};

function abcd(obj1, a, b, c) {
    console.log(this);
}

abcd.call(obj1);
abcd.apply(obj1, [1, 2, 3])  // rarely use

abcd.bind(obj1, 1, 2, 3); // ye function ko chlata nhi hai, ye bss obj ki ek new copy bna deta hai and this ko as a object insert kr deta hai
// for checking on console:
let bindCheck = abcd.bind(obj1, 1, 2, 3); // call the bindCheck(); on console to see difference