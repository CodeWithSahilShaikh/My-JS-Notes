// DOM ka code and logic ka code alag rehna chahiye
// ise hm kehte hai separation of Concerns

const btn = document.querySelector("button");
const ul = document.querySelector("ul");


btn.addEventListener("click", function () {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    let add = num1 + num2;
    let li = document.createElement("li");
    li.textContent = add;
    ul.appendChild(li);

});

// See upr jo aapne code likha hai iska logic work toh sahi kr rha hai but ye ek kharab code hai kyuki hmne DOM ko addition ke sath mix kr rkha hai. 
// see neeche wala example jaha hmne ye alag alag krke likha hai:

function add(n1, n2) {
    return n1 + n2;
}

btn.addEventListener("click", function () {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    let finalAdd = add(num1, num2);
    let li = document.createElement("li");
    li.textContent = add;
    ul.appendChild(li);

});