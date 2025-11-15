// ## Topic - Module Pattern (IIFE)

// Module pattern ek design pattern hai jisme hum apne code ek self executing function (IIFE) ke ander likhte hai, taki variables aur functions private rahe. aur aap sirf wahi bahar bhejte ho return ke through jo aapko bahar se access krana hai.

// Iske andar se ham sirf wahi cheezein return karte hain jo bahar use karni hai.

// Is pattern ka main fayda hai data hiding (encapsulation) aur clean structure, taaki code secure, reusable aur manageable ban sake.

// note: module pattern ki shuruat hoti hai iife se

// iife
let Bank = (function () {
    let bankbalance = 12000; // its private, and must be private, ye return object me allow nhi hona chahiye

    function checkBalance() {
        console.log(bankbalance)
    }

    function setbalance(val) {
        bankbalance = val;
    }

    function withdraw(val) {
        if (val <= bankbalance) {
            bankbalance -= val;
            console.log(bankbalance);
        }
    }

    return {
        checkBalance,
        setbalance,
        withdraw,
    };
})();

Bank.setbalance(110000);

// ham jo bhi cheeze bnayenge wo iife ke andr bnayenge, wo private hojata hai and aapko iife ke andr se return krna padtaa hai ek object, aur aapko jo-jo bahr access krana hai wo us object me dal do


// ## Topic - "Revealing Module Pattern"

// ye bilkul module pattern ki tarah same hai.
// bss ek chota sa frk hai return krte waqt module pattern me jis name se aapka functon hai wahi same name aapko retun me bahr bhejna padta hai but Revealing module pattern me aap chaho toh badal skte ho.
// For example:
return {
    check = checkBalance,
    set = setbalance,
    draw = withdraw
}
