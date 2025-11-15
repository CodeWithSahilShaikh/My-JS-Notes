// See hme ye nhi chahiye ki baar baar screen pr DOM channge ho because agr hmne ye kiya toh hmari websites bohot dheeeme (slow) ho jati hai.

const ul = document.querySelector("ul");

for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = i;
  ul.appendChild(li);
}

// Ye jo hmne upr jo trkiya use kiya hai isme jitni baar bhi li add ho rhe toh utni baar DOM bhi refresh ho rha tha, ye hmari website ko slow ya laggi kr skta hai isliye hme ye use nhi krna. 
// niche wala trika dekhte hai jo isse best hai:

const ul2 = document.querySelector("ul");
const space = document.createDocumentFragment();  // yee hme memory me ek space allote kr deta hai. Ye ek baar me sare elemnts memory se utha kr li me print kr dega jisse hmare browser pr load nhi pdta

for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = i;
  space.appendChild(li);  // now li me append krne ki jgh hm sapce me append kr sakte hai.
}

ul2.appendChild(space);  // ab last me hm space ko ul me append kr denge.