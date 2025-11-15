// Call Stack (Execution Stack)

// JS single-line threaded hai -> ek time par ek hi kaam karta hai.
// Jab tum function call karte ho -> wo stack ke top pe chla jata hai (pop ho jata hai.)

function a() {
    console.log("a");
}

function b() {
    a();
    console.log("b");
}

function c() {
    b();
    console.log("c");
}

c();

// Call-Stack kis tarike se kaam krta hai?
// -> jaise-jaise aap functions ko call krte ho wo aapke call stack me jate jate hai, jb ek function khatm ho jata hai (basically call stack se ht jata hai) tbhi dursa function chlta hai.


// Topic - Web APIs
// You know?  Console, setTimeout, setInterval, Alert, prompt -----Ye sabhi JS ka part nhi hoti hai.
// Ye sb Browser deta hai, aur inhi ko ham Web APIs kehte hai.
// So Web APIs means all the thing jo hme browser se  milti hai.


// Topic - Event Loop
// Kaha jata hai ki jo bhi web APIs ke through cheezein chlti hai, wo jb bhi complete hoti hai ham unhe dalte haai Callback Queue (task queue) me 

// Suppose there are two container 1st is Call stack and 2nd is Task queue
// Call Stack me jo hai pehle wo chlta hai line wise
// setTimeout wgrh call satck me nhi jate hai wo Task queue me jate hai.
// jb Call stack khali hojata hai tb Task queue me jo bhi hai wo call stack me aata hai and then inhe chlaya jata hai.
// See jbtk call stack puri trh khali nhi ho jata tb tk task queue me se kuch bhi call stack me nhi aata hai, and jb ye call stack khali hojata hai tb ye task queue me jojo hai wo aate hai.
// ab inke beech me koi najar bhi rkhta hoga ki call stack kb khali hoga and task queue ke setTimeout wgrh kb call satck me jayenge.
// Toh ise hi Event Loop kehte hai, basically ye mediator hai inn dono ke beech, jo ki ye check krta hai ki call stack kb khali hoga, and jb call satck khali hojata hai tb ye task queue se ek ek bnda utha kr call stack me dalta hai aur unhe execute krake bahr nikalta hai.
// Ye kaam hai Event Loop ka.