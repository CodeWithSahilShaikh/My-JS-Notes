// Topic -> Debouncing

// Debouncing -> Aap koi action kar rahe ho and aap ye nahi chaahte har action pe kuch ho, jab bhi mere actions ke beech mein koi specific gap aajaye to fir reaction perform ho.

// Listen, koi bhi ye debouncing, throtling inn sab cheezo ke code yaad nhi krta sb ye sab chatgpt, google, stackoverflow se nikalte hai.

function debounce(fnc, delay) {
    let timer;                 // ek variable bna jiski name timer hai & value undefined
    return function(...args) {    // ...agrs = sari details jo input se related hai
        clearTimeout(timer);
        timer = setTimeout(() => {
            console.log("helloooo");
            fnc(...args);
        }, delay);
    };
}

document.querySelector('input').addEventListener('input', debounce(function() {
    console.log("hey");
}, 1000)
);

// yaha har bar jb input pr value aayega toh  debounce function chlega jo ki 1 second ke gap pr hey print krega.

// Imp - > jb bhi ham kisi function ke name ke just baad bracket lga dete hai toh wo usi wqt chl jata hai, means upr wale example me debounce function tabhi chl gya tha jb code read ho rha tha (means hmare input likhne se pehle)
// Actual me kya hota hai jo debounce function ka return function hai wo hi debounce ko call krte waqt aa jata hai(debounce(function() )



// Topic -> Throttling

// debounce kya hota tha?
// debounce -> ek delay bataaoge tum utna delay jab bhi aayega action ka reaction milega

// Now throttle kya hota hai?
// throttle -> interval par chalaunga, action hota raha and aapne ek interval bataya to utne interval me aapka event chlta rhega

// Dono ke code kafi similar hote hai:

function throttle(fnc, delay) {
    let timer= 0;
    return function(...args) {
        let now = Date.now();
        if(now - timer >= delay) {
            timer = now;
            fnc(...args);
        }
    };
}

input.addEventListener('input', throttle(function() {
    console.log("ran");
}, 1000)
);