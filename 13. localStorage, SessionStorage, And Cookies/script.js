// Local Storage: Aapke browser ke andr data store karna jo ki browser band hone pr bhi delete nhi hoga.

// Session Storage: ye aapka data temporarily store karta hai matlab ki tab band hua aur data gaya.

// Cookies: Ye bhi data store karta hai and aapka data browser ke cookies naam ki property mein save hota hai and ye cookie concept kam data ya light data ke liye hota hai.

// Topic 1: Local Storage
// i) Store kaise kare
    localStorage.setItem("key", "value");  
    // ii) data fetch kaise kare
    localStorage.getItem("key");
    // iii) remove kaise kare
    localStorage.removeItem("key");
    // iv) update kaise kare
    localStorage.setItem("key", "new value");
    // v) clear kaise kare
    localStorage.clear();

    // Note: Local storage me sirf string data hi store hota hai. But we can store array and object also by converting them into string using JSON.stringify() method. and retrieving them using JSON.parse() method.


// Topic 2: Session Storage
// i) Store kaise kare
    sessionStorage.setItem("key", "value");
    // ii) data fetch kaise kare
    sessionStorage.getItem("key");
    // iii) remove kaise kare
    sessionStorage.removeItem("key");
    // iv) update kaise kare
    sessionStorage.setItem("key", "new value");
    // v) clear kaise kare
    sessionStorage.clear();


// Topic 3: Cookies
// browser me chota data store krne ke liye cookies ka use hota hai.
// ~4kb tak ka data store kar sakte hain.
// localStorage SessionStorage - ~5MB tak ka data store kar sakte hain.

// Cookies mein jo bhi data store karoge wo data page reload par automatically server par jayega.

// Cookies ko set karne ke liye
document.cookie = "key=value";

// Cookies se data fetch karne ke liye
let cookies = document.cookie;

// Cookies ko remove karne ke liye
document.cookie = "key=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

// Cookies ko update karne ke liye
document.cookie = "key=new_value";

// Cookies ko clear karne ke liye
document.cookie = "key=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
