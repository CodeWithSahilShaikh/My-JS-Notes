// Event Handling : Browser me page pr koi bhi harkat karo event raise ho jayega.
// kuch bhi screen par ho aur aapko reaction dena ho to us waqt aapko event handle karna aana chahiye.
// Event mtlb hota hai koi action hua.
// Event listener ka mtlb hai aapne koi action ka reaction diya.

// STEP 1: Select the element
let paragraph = document.querySelector("p");

// STEP 2: Define the event handler function
function dblClick() {
   paragraph.style.color = "red";
}

// STEP 3: Attach the event listener
paragraph.addEventListener("dblclick", dblClick);

// ham Function aur attachment ek sath kr sakte hai but fir hme remove krne me dikkt aayegi isliye iske alg alg krke 3 stemps me hi krna.

// Remove the event listener
paragraph.removeEventListener("dblclick", dblClick);


// Input event handler
let p = document.querySelector("input");
function handleInput(dets) {
    if (dets.data !==null) {   //BACKSPACE press krne pr data null hojata hai isliye ye condition lagayi hai.
        console.log(dets.data);
    }
}
p.addEventListener("input", handleInput);


// change event: ye tab chlta hai jab aapka koi input select ya textarea mein koi change hojaaye

let sel = document.querySelector("select");
let device = document.querySelector("#device");

function handleChange(dets) {
    console.log(dets.target.value);
}
sel.addEventListener("change", handleChange);


function handleDeviceChange(dets) {
    device.textContent = `${dets.target.value} Device Selected`;
}
sel.addEventListener("change", handleDeviceChange);


// Mouse Events
// i) Mouse Click:
let box = document.querySelector(".box");
function handleClick() {
    box.style.backgroundColor = "blue";
}
box.addEventListener("click", handleClick);

//ii) Mouse Over:
function handleMouseOver() {
    box.style.backgroundColor = "green";
}
box.addEventListener("mouseover", handleMouseOver);

// iii) Mouse Out:
function handleMouseOut() {
    box.style.backgroundColor = "red";
}
box.addEventListener("mouseout", handleMouseOut);

// iv) Mouse Leave:
function handleMouseLeave() {
    box.style.backgroundColor = "purple";
}
box.addEventListener("mouseleave", handleMouseLeave);
 
// v) Mouse Move:
function handleMouseMove() {
    box.style.backgroundColor = "orange";
}
box.addEventListener("mousemove", handleMouseMove);


// Event Bubbling : if you have nested elements and you click on the child element, the event will bubble up to the parent elements.


// jab bhi aap click krte ho ya koi bhi event raise krte ho to aapka jo event flow do phases me chlta hai:

// 1. Capturing Phase: Event sabse pehle parent se child ki taraf flow hota hai.
// 2. Bubbling Phase: Event child se parent ki taraf flow hota hai.

// Note: hmesha phase 1 hi pehle hoti hai par vo by default off rehti hai, agr ham usey on kr de to pehle phase 1 ka answer milega. (pehle capture phase chlta hai and fir bubbling phase chlta hai)

// Capturing Phase ko on krne ke liye aapko addEventListener me 3rd argument me true pass krna padega. (function ke baad)