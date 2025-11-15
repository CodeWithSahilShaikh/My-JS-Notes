// scope hai aap apne created variables and functions kaha tak use kar skte ho.
// Types
// 1. Global Scope
// 2. Functional Scope
// 3. Block Scope



// Execution Context: Its a abstract (jise touch ni kr skte only feel kr skte hai) and hypothetical scenario where variables and functions are accessible.
//  JS sabse pehle jaise hi aapka function dekhta hai sabse pehle JS banaata hai execution context, ye ek process hai jo ki do different phases mein chalta hai, memory phase and doosre ka naam hai execution phase.


// Lexical Scoping: Iska matlab hai ki aapka function apne parent scope ke variables ko access kar sakta hai.

// JS follows lexical scoping.

// Dynamic Scoping (not exist in JS): It means kaha se call kr rhe ho uspe depend krega ki kya value milegi. 

let a =12;

function abcd() {
    console.log(a);
}

function defg() {
    let a = 13;
    console.log(a);
}

defg();

// Closures hote hai functions jo ki kisi parent function ke andr ho aur andr wala function return ho rha ho, and returning function use kre parent function ka koi variable.

// ye sach hai ke fnc ke khatam hone pe aapko fnc and uske variable khatm hojaate hai, par jab bhi closure banta hai to aapka fnc aur uske variable ka ek backlink bnaya jata hai aur uska naam hota hai [[environment]]
 
function outer() {
    let a = 10;
    return function() {
        console.log(a);
    }
}
let inner = outer();
inner(); // 10

// Encapsulation: Iska matlab hai ki aap apne variables ko private rakh sakte ho, sirf closure ke through access kar sakte ho.