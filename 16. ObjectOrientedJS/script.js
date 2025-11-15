// humein seekhna hai factories banaana, mtlb ki aap ek baar blueprint bana do ki har object kaisa dikhega and hum log naye naye object with different values bana paayenge, yahii upar se poora kaam hai OOP mein.

CreatePencil.prototype.write = function() {
    let h1 = document.createElement("h1");
    h1.innerText = "Hey how are you";
    h1.style.color = this.color;
    document.body.appendChild(h1);
}



function CreatePencil(name, price, color, company) {
    this.name = name;
    this.price = price;
    this.color = color;
    this.company = company;
    this.write = function() {
        let h1 = document.createElement("h1");
        h1.innerText = "Hey how are you";
        h1.style.color = this.color;
        document.body.appendChild(h1);
    }
}

let pencil1 = new CreatePencil("Nataraj", 10, "Black", "Nataraj");
let pencil2 = new CreatePencil("Apsara", 12, "Blue", "Apsara");


// agar tumhara constructor function koi field apne prototype par attach karle to us constructor se bnne waale sabhi new instances yaani ki objects ke paas wo field automatically chali jati hai.
// CreatePencil.prototype.company = "Parker";



// Class
class CreatePencil {
    constructor(name, price, color, company) {
        this.name = name;
        this.price = price;
        this.color = color;
        this.company = company;
    }

    write() {
        let h1 = document.createElement("h1");
        h1.innerText = "Hey how are you";
        h1.textContent = text
        h1.style.color = this.color;
        document.body.appendChild(h1);
    }
}

// extends: Basically aapne already ek class bna rkhi hai then aapne ek new class bnai, now new class purani class ki sari values ko use kr skti hai and apni value bhi add kr sakti hai
// example:
class Admin extends User {
    constructor(name, age, role) {
        super(name, age); // It will call the constructor of User
        this.role = Admin;
    }
    remove(){
        document.querySelectorAll("h1").forEach(el => el.remove());
    }
}

// super: See upr wala example

// Classical Inheritance : (ye sb language me hoti hai like Java cpp)
// Classes bnana and unhe extend kr dena.  (like upr extend wala example)

// prototypal Inheritance: ye sirf javascript me hoti hai. ek object hai aap chaaho to uski saari properties/methods ko inherit kara dete ho dusre object mein.

// example:
let a = {};
let b = Object.create(a);