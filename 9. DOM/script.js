
// HME KYA KYA AANA CHAHIYE ISME:
// dom manipulation
// html se element select krna.
// text badalna
//html badalna
// css badalna
// attribute badalna
// event listener add krna

let abcd = document.querySelector("h1");
console.dir(abcd);   

document.querySelectorAll("h1");
console.log(document.querySelectorAll("h1"));

// Text/ content Access:
abcd.textContent = "New Content";
// abcd.innerText = "New Inner Text";
// abcd.innerHTML = "<span>New HTML Content</span>";
// abcd.outerHTML = "<h2>New Outer HTML</h2>";


// Attribute Manipulation
abcd.setAttribute("class", "new-class");
console.log(abcd.getAttribute("class"));
// abcd.removeAttribute("class");  


// Dynamic DOM Manipulation
// Creating new elements
let newElement = document.createElement("h2");
newElement.textContent = "New Heading";
document.body.appendChild(newElement);


// Append (Badme) & Prepend (Pehle)
document.body.appendChild(newElement);
document.body.prepend(newElement);

// ClassList
abcd.classList.add("another-class");
abcd.classList.remove("new-class");
abcd.classList.toggle("toggle-class");
console.log(abcd.classList.contains("another-class"));
